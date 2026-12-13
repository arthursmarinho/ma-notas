import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma/prisma.service.js';
import type { AuthTokenResponse, JwtPayload, PublicUser } from './auth.types.js';
import { LoginDto } from './dto/login.dto.js';
import { RegisterDto } from './dto/register.dto.js';
export declare class AuthService {
    private readonly prisma;
    private readonly jwtService;
    constructor(prisma: PrismaService, jwtService: JwtService);
    register(dto: RegisterDto): Promise<AuthTokenResponse>;
    login(dto: LoginDto): Promise<AuthTokenResponse>;
    me(payload: JwtPayload): Promise<PublicUser>;
    private signToken;
    private isUniqueViolation;
}
