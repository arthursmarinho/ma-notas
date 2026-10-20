import type { Request } from 'express';
export type JwtPayload = {
    sub: number;
    username: string;
};
export type AuthenticatedRequest = Request & {
    user: JwtPayload;
};
