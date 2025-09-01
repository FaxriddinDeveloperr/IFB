import { Controller, Post, UseInterceptors, UploadedFile, BadRequestException, Get, Query } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { LeadsService } from './leads.service';

@Controller('api/leads')
export class LeadsController {
	constructor(private readonly leadsService: LeadsService) {}

	@Post('import')
	@UseInterceptors(FileInterceptor('file'))
	async importCsv(@UploadedFile() file?: Express.Multer.File) {
		if (!file) throw new BadRequestException('CSV file is required');
		const result = await this.leadsService.importCsv(file.buffer.toString('utf-8'));
		return result;
	}

	@Get()
	async list(@Query('status') status?: string, @Query('page') page = '1', @Query('limit') limit = '20') {
		return this.leadsService.list({ status, page: parseInt(page), limit: parseInt(limit) });
	}
}
