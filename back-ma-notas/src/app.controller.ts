import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service.js';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getStatus(): string {
    return 'Rodando';
  }

  @Get('health')
  getHealth(): string {
    return this.appService.getStatus();
  }
}
