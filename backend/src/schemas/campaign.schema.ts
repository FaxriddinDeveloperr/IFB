import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type CampaignDocument = HydratedDocument<Campaign>;

export type CampaignStatus = 'idle' | 'running' | 'paused' | 'completed';

@Schema({ timestamps: true })
export class Campaign {
  @Prop({ required: true })
  name!: string;

  @Prop({ type: String, enum: ['idle', 'running', 'paused', 'completed'], default: 'idle' })
  status!: CampaignStatus;

  @Prop({ type: Number, default: 1, min: 1, max: 10 })
  concurrency!: number;
}

export const CampaignSchema = SchemaFactory.createForClass(Campaign);

