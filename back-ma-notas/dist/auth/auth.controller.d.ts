import { AuthService } from './auth.service.js';
import type { JwtPayload } from './auth.types.js';
import { LoginDto } from './dto/login.dto.js';
import { RegisterDto } from './dto/register.dto.js';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    register(dto: RegisterDto): Promise<import("./auth.types.js").AuthTokenResponse>;
    login(dto: LoginDto): Promise<import("./auth.types.js").AuthTokenResponse>;
    me(user: JwtPayload): Promise<import("./auth.types.js").PublicUser>;
}
