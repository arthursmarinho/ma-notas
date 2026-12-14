var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { ConflictException, Injectable, UnauthorizedException, } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { compare, hash } from 'bcryptjs';
import { PrismaService } from '../prisma/prisma.service.js';
const publicUserSelect = {
    id: true,
    email: true,
    username: true,
};
let AuthService = class AuthService {
    prisma;
    jwtService;
    constructor(prisma, jwtService) {
        this.prisma = prisma;
        this.jwtService = jwtService;
    }
    async register(dto) {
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
        }
        catch (error) {
            if (this.isUniqueViolation(error)) {
                throw new ConflictException('Email or username already in use');
            }
            throw error;
        }
    }
    async login(dto) {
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
    async me(payload) {
        const user = await this.prisma.user.findUnique({
            where: { id: payload.sub },
            select: publicUserSelect,
        });
        if (!user) {
            throw new UnauthorizedException('Invalid token');
        }
        return user;
    }
    signToken(userId, username) {
        const payload = { sub: userId, username };
        return this.jwtService.signAsync(payload);
    }
    isUniqueViolation(error) {
        return (typeof error === 'object' &&
            error !== null &&
            'code' in error &&
            error.code === 'P2002');
    }
};
AuthService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService,
        JwtService])
], AuthService);
export { AuthService };
//# sourceMappingURL=auth.service.js.map