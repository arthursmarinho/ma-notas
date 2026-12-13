import type { JwtPayload } from '../auth/auth.types.js';
import { ProfileService } from './profile.service.js';
export declare class ProfileController {
    private readonly profileService;
    constructor(profileService: ProfileService);
    me(user: JwtPayload): Promise<import("./profile.types.js").ProfileResponse>;
}
