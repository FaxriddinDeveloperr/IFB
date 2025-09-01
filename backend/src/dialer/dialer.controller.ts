import { Controller, Param, Post } from '@nestjs/common';
import { DialerService } from './dialer.service';

@Controller('api/dialer')
export class DialerController {
  constructor(private readonly dialer: DialerService) {}

  @Post('start/:campaignId')
  start(@Param('campaignId') campaignId: string) {
    return this.dialer.startCampaign(campaignId);
  }

  @Post('stop/:campaignId')
  stop(@Param('campaignId') campaignId: string) {
    return this.dialer.stopCampaign(campaignId);
    
  }
}

