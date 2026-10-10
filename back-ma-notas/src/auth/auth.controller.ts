import {
  Body,
  Controller,
  Get,
  Post,
  UseGuards,
  Request,
} from '@nestjs/common';
import { LoginDto } from '../users/dto/login.dto.js';
import { AuthService } from './auth.service.js';
import { JwtAuthGuard } from './jwt/jwt-auth.guard.js';
import { RegisterDto } from '../users/dto/register.dto.js';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  async register(@Body() dto: RegisterDto) {
    return this.authService.register(dto);
  }

  @Post('login')
  async login(@Body() dto: LoginDto) {
    return this.authService.login(dto);
  }

  @UseGuards(JwtAuthGuard)
  @Get('me')
  async getProfile(@Request() req: any) {
    const { password, ...user } = req.user;
    return user;
  }
}
