import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Campaign, CampaignSchema, Lead, LeadSchema, CallLog, CallLogSchema } from '../schemas';
import { DialerService } from './dialer.service';
import { DialerController } from './dialer.controller';
import { TwilioModule } from '../twilio/twilio.module';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Campaign.name, schema: CampaignSchema },
      { name: Lead.name, schema: LeadSchema },
      { name: CallLog.name, schema: CallLogSchema },
      
    ]),
    TwilioModule,
  ],
  controllers: [DialerController],
  providers: [DialerService],
  exports: [MongooseModule, DialerService],
})
export class DialerModule {}
