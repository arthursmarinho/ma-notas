import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getStatus() {
    return {
      name: 'ma-reviews-api',
      status: 'ok',
    } as const;
  }
}
