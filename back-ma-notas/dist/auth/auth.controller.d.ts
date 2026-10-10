import { LoginDto } from '../users/dto/login.dto.js';
import { AuthService } from './auth.service.js';
import { RegisterDto } from '../users/dto/register.dto.js';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    register(dto: RegisterDto): Promise<{
        user: {
            id: any;
            email: any;
            name: any;
        };
        accessToken: string;
    }>;
    login(dto: LoginDto): Promise<{
        user: {
            id: any;
            email: any;
            name: any;
        };
        accessToken: string;
    }>;
    getProfile(req: any): Promise<any>;
}
