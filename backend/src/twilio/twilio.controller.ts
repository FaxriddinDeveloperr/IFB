import { Body, Controller, Post, Req, Res } from '@nestjs/common';
import { Response, Request } from 'express';

@Controller('api/twilio')
export class TwilioController {
  @Post('voice/answer')
  answer(@Req() _req: Request, @Res() res: Response) {
    const sellerPhone = process.env.TEST_SELLER_PHONE || '+10000000000';
    const twiml = `<?xml version="1.0" encoding="UTF-8"?><Response><Dial timeout="20">${sellerPhone}</Dial></Response>`;
    res.set('Content-Type', 'text/xml');
    return res.send(twiml);
  }

  @Post('voice/status')
  status(@Body() body: any) {
    // For MVP, just echo back
    return { ok: true, body };
  }
}

