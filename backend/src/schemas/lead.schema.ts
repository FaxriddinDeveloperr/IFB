import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';

export type LeadDocument = HydratedDocument<Lead>;

export type LeadStatus =
  | 'new'
  | 'calling'
  | 'answered'
  | 'no_answer'
  | 'failed'
  | 'transferred'
  | 'completed';

@Schema({ timestamps: true })
export class Lead {
  @Prop({ required: true, index: true })
  phone!: string;

  @Prop({ type: String, default: 'new' })
  status!: LeadStatus;

  @Prop({ type: Date, default: null })
  lastCallAt!: Date | null;

  @Prop({ type: Number, default: 0 })
  attempts!: number;

  @Prop({ type: Types.ObjectId, ref: 'Campaign', default: null, index: true })
  campaignId!: Types.ObjectId | null;

  @Prop({ type: Object, default: {} })
  meta!: Record<string, unknown>;
}

export const LeadSchema = SchemaFactory.createForClass(Lead);
LeadSchema.index({ campaignId: 1, phone: 1 }, { unique: true, sparse: true });

