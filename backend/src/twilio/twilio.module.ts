import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { CallLog, CallLogSchema } from '../schemas';
import { TwilioService } from './twilio.service';
import { TwilioController } from './twilio.controller';

@Module({
  imports: [MongooseModule.forFeature([{ name: CallLog.name, schema: CallLogSchema }])],
  controllers: [TwilioController],
  providers: [TwilioService],
  exports: [MongooseModule, TwilioService],
})
export class TwilioModule {}
