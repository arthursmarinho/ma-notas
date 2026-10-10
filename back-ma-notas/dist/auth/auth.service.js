var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a;
import { ConflictException, Injectable, UnauthorizedException, } from '@nestjs/common';
import { UsersService } from '../users/users.service.js';
let AuthService = class AuthService {
    usersService;
    jwtService;
    constructor(usersService, jwtService) {
        this.usersService = usersService;
        this.jwtService = jwtService;
    }
    async register(dto) {
        const existingUser = await this.usersService.findByEmail(dto.email);
        if (existingUser) {
            throw new ConflictException('Email já está em uso.');
        }
        const hashedPassword = await bcrypt.hash(dto.password, 10);
        const user = await this.usersService.create({
            ...dto,
            password: hashedPassword,
        });
        const token = this.generateJwt(user.id, user.email);
        return {
            user: {
                id: user.id,
                email: user.email,
                name: user.name,
            },
            accessToken: token,
        };
    }
    async login(dto) {
        const user = await this.usersService.findByEmail(dto.email);
        if (!user) {
            throw new UnauthorizedException('Credenciais inválidas.');
        }
        const isPasswordValid = await bcrypt.compare(dto.password, user.password);
        if (!isPasswordValid) {
            throw new UnauthorizedException('Credenciais inválidas.');
        }
        const token = this.generateJwt(user.id, user.email);
        return {
            user: {
                id: user.id,
                email: user.email,
                name: user.name,
            },
            accessToken: token,
        };
    }
    generateJwt(userId, email) {
        return this.jwtService.sign({ sub: userId, email });
    }
};
AuthService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [UsersService, typeof (_a = typeof JwtService !== "undefined" && JwtService) === "function" ? _a : Object])
], AuthService);
export { AuthService };
//# sourceMappingURL=auth.service.js.map