import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { compare, hash } from 'bcryptjs';
import { PrismaService } from '../prisma/prisma.service.js';
import type { AuthTokenResponse, JwtPayload, PublicUser } from './auth.types.js';
import { LoginDto } from './dto/login.dto.js';
import { RegisterDto } from './dto/register.dto.js';

const publicUserSelect = {
  id: true,
  email: true,
  username: true,
} as const;

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
  ) {}

  async register(dto: RegisterDto): Promise<AuthTokenResponse> {
    const email = dto.email.trim().toLowerCase();
    const username = dto.username.trim().toLowerCase();

    const existing = await this.prisma.user.findFirst({
      where: {
        OR: [{ email }, { username }],
      },
      select: { email: true, username: true },
    });

    if (existing) {
      if (existing.email === email) {
        throw new ConflictException('Email already in use');
      }
      throw new ConflictException('Username already in use');
    }

    const password = await hash(dto.password, 10);

    try {
      const user = await this.prisma.user.create({
        data: {
          email,
          username,
          password,
        },
        select: publicUserSelect,
      });

      return {
        accessToken: await this.signToken(user.id, user.username),
        user,
      };
    } catch (error) {
      if (this.isUniqueViolation(error)) {
        throw new ConflictException('Email or username already in use');
      }

      throw error;
    }
  }

  async login(dto: LoginDto): Promise<AuthTokenResponse> {
    const identifier = dto.identifier.trim().toLowerCase();
    const user = await this.prisma.user.findFirst({
      where: {
        OR: [{ email: identifier }, { username: identifier }],
      },
    });

    if (!user || !(await compare(dto.password, user.password))) {
      throw new UnauthorizedException('Invalid credentials');
    }

    return {
      accessToken: await this.signToken(user.id, user.username),
      user: {
        id: user.id,
        email: user.email,
        username: user.username,
      },
    };
  }

  async me(payload: JwtPayload): Promise<PublicUser> {
    const user = await this.prisma.user.findUnique({
      where: { id: payload.sub },
      select: publicUserSelect,
    });

    if (!user) {
      throw new UnauthorizedException('Invalid token');
    }

    return user;
  }

  private signToken(userId: number, username: string) {
    const payload: JwtPayload = { sub: userId, username };
    return this.jwtService.signAsync(payload);
  }

  private isUniqueViolation(error: unknown): boolean {
    return (
      typeof error === 'object' &&
      error !== null &&
      'code' in error &&
      error.code === 'P2002'
    );
  }
}
