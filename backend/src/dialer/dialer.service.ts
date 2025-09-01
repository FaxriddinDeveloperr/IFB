import { Injectable, Logger } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Campaign, CampaignDocument, Lead, LeadDocument } from '../schemas';
import { TwilioService } from '../twilio/twilio.service';

@Injectable()
export class DialerService {
  private readonly logger = new Logger(DialerService.name);
  private runningCampaigns = new Set<string>();

  constructor(
    @InjectModel(Campaign.name) private readonly campaignModel: Model<CampaignDocument>,
    @InjectModel(Lead.name) private readonly leadModel: Model<LeadDocument>,
    private readonly twilio: TwilioService,
  ) {}

  async startCampaign(campaignId: string) {
    if (this.runningCampaigns.has(campaignId)) return { ok: true, running: true };
    this.runningCampaigns.add(campaignId);
    this.loop(campaignId).catch((e) => this.logger.error(e));
    return { ok: true };
  }

  async stopCampaign(campaignId: string) {
    this.runningCampaigns.delete(campaignId);
    return { ok: true };
  }

  private async loop(campaignId: string) {
    while (this.runningCampaigns.has(campaignId)) {
      const lead = await this.leadModel.findOneAndUpdate(
        { campaignId: new Types.ObjectId(campaignId), status: 'new' },
        { $set: { status: 'calling', lastCallAt: new Date() }, $inc: { attempts: 1 } },
        { new: true },
      );
      if (!lead) {
        await new Promise((r) => setTimeout(r, 2000));
        continue;
      }
      const answerUrl = `${process.env.APP_PUBLIC_URL || 'http://localhost:3000'}/api/twilio/voice/answer`;
      const statusUrl = `${process.env.APP_PUBLIC_URL || 'http://localhost:3000'}/api/twilio/voice/status`;
      try {
        await this.twilio.callLead({ to: lead.phone, answerUrl, statusCallbackUrl: statusUrl });
        // Wait 30s for answer then mark no_answer if still calling
        await new Promise((r) => setTimeout(r, 30000));
        const fresh = await this.leadModel.findById(lead.id);
        if (fresh && fresh.status === 'calling') {
          fresh.status = 'no_answer';
          await fresh.save();
        }
      } catch (e) {
        this.logger.error(`Call failed for lead ${lead.phone}: ${e}`);
        await this.leadModel.updateOne({ _id: lead._id }, { $set: { status: 'failed' } });
      }
    }
  }
}

