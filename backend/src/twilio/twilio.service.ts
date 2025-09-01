import { Injectable, Logger } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CallLog, CallLogDocument } from '../schemas';
import { Twilio } from 'twilio';

@Injectable()
export class TwilioService {
  private readonly logger = new Logger(TwilioService.name);
  private readonly client: Twilio;

  constructor(@InjectModel(CallLog.name) private readonly callLogModel: Model<CallLogDocument>) {
    this.client = new Twilio(process.env.TWILIO_ACCOUNT_SID ?? '', process.env.TWILIO_AUTH_TOKEN ?? '');
  }

  async callLead(params: { to: string; statusCallbackUrl: string; answerUrl: string }) {
    const from = process.env.TWILIO_CALLER_ID as string;
    const call = await this.client.calls.create({
      to: params.to,
      from,
      url: params.answerUrl,
      statusCallback: params.statusCallbackUrl,
      statusCallbackEvent: ['initiated', 'ringing', 'answered', 'completed'],
    });
    this.logger.log(`Created call ${call.sid} to ${params.to}`);
    return call;
  }
}


