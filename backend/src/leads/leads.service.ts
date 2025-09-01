import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Lead, LeadDocument } from '../schemas';
import { parse } from 'csv-parse/sync';

function normalizePhone(phone: string): string | null {
  const cleaned = phone.replace(/[^\d+]/g, '');
  if (!cleaned.startsWith('+')) return null;
  if (cleaned.length < 10) return null;
  return cleaned;
}

@Injectable()
export class LeadsService {
  constructor(@InjectModel(Lead.name) private readonly leadModel: Model<LeadDocument>) {}

  async importCsv(csvText: string): Promise<{ imported: number; skipped: number }>
  {
    const records: string[][] = parse(csvText, { skip_empty_lines: true });
    let imported = 0;
    let skipped = 0;
    for (const row of records) {
      const raw = row[0]?.toString().trim();
      if (!raw) { skipped++; continue; }
      const phone = normalizePhone(raw);
      if (!phone) { skipped++; continue; }
      try {
        await this.leadModel.updateOne({ phone }, { $setOnInsert: { phone } }, { upsert: true });
        imported++;
      } catch {
        skipped++;
      }
    }
    return { imported, skipped };
  }

  async list(params: { status?: string; page: number; limit: number }) {
    const filter: any = {};
    if (params.status) filter.status = params.status;
    const page = Math.max(1, params.page || 1);
    const limit = Math.max(1, Math.min(100, params.limit || 20));
    const [items, total] = await Promise.all([
      this.leadModel.find(filter).skip((page - 1) * limit).limit(limit).sort({ createdAt: -1 }),
      this.leadModel.countDocuments(filter),
    ]);
    return { items, total, page, limit };
  }
}

