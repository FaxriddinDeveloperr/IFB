import { Body, Controller, Get, Post } from '@nestjs/common';
import { SellersService } from './sellers.service';

// MVP note: we don't attach real auth; using a fixed userId for demo
const DEMO_USER_ID = '000000000000000000000000';

@Controller('api/sellers/me')
export class SellersController {
  constructor(private readonly sellers: SellersService) {}

  @Get()
  me() {
    return this.sellers.getByUserId(DEMO_USER_ID);
  }

  @Post()
  updateProfile(@Body() body: { phone: string }) {
    return this.sellers.upsertProfile(DEMO_USER_ID, body.phone);
  }

  @Post('availability')
  setAvailability(@Body() body: { availability: 'available' | 'busy' | 'offline' }) {
    return this.sellers.setAvailability(DEMO_USER_ID, body.availability);
  }
}


