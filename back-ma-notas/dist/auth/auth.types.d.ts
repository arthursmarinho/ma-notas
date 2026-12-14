import type { Request } from 'express';
export type JwtPayload = {
    sub: number;
    username: string;
};
export type PublicUser = {
    id: number;
    email: string;
    username: string;
};
export type AuthTokenResponse = {
    accessToken: string;
    user: PublicUser;
};
export type AuthenticatedRequest = Request & {
    user: JwtPayload;
};
