import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';

export type CallLogDocument = HydratedDocument<CallLog>;

export type CallStatus =
  | 'initiated'
  | 'ringing'
  | 'answered'
  | 'no_answer'
  | 'busy'
  | 'failed'
  | 'transferred'
  | 'completed';

@Schema({ timestamps: true })
export class CallLog {
  @Prop({ type: Types.ObjectId, ref: 'Lead', index: true })
  leadId!: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'Seller', default: null, index: true })
  sellerId!: Types.ObjectId | null;

  @Prop({ type: String, default: null })
  twilioCallSid!: string | null;

  @Prop({ type: String, default: 'initiated' })
  status!: CallStatus;

  @Prop({ type: Number, default: null })
  durationSec!: number | null;

  @Prop({ type: Date, default: () => new Date() })
  startedAt!: Date;

  @Prop({ type: Date, default: null })
  endedAt!: Date | null;

  @Prop({ type: String, default: null })
  notes!: string | null;

  @Prop({ type: Object, default: {} })
  raw!: Record<string, unknown>;
}

export const CallLogSchema = SchemaFactory.createForClass(CallLog);

