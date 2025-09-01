import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Seller, SellerDocument } from '../schemas';

@Injectable()
export class SellersService {
  constructor(@InjectModel(Seller.name) private readonly sellerModel: Model<SellerDocument>) {}

  async getByUserId(userId: string) {
    return this.sellerModel.findOne({ userId: new Types.ObjectId(userId) });
  }

  async upsertProfile(userId: string, phone: string) {
    return this.sellerModel.findOneAndUpdate(
      { userId: new Types.ObjectId(userId) },
      { $set: { phone } },
      { new: true, upsert: true },
    );
  }

  async setAvailability(userId: string, availability: 'available' | 'busy' | 'offline') {
    return this.sellerModel.findOneAndUpdate(
      { userId: new Types.ObjectId(userId) },
      { $set: { availability } },
      { new: true, upsert: true },
    );
  }
}


