import Cookies from "js-cookie";

export const AUTH_TOKEN_COOKIE = "token";

const COOKIE_DAYS = 7;

export function getAuthToken(): string | undefined {
  return Cookies.get(AUTH_TOKEN_COOKIE);
}

export function setAuthToken(token: string): void {
  Cookies.set(AUTH_TOKEN_COOKIE, token, {
    expires: COOKIE_DAYS,
    sameSite: "lax",
    path: "/",
  });
}

export function clearAuthToken(): void {
  Cookies.remove(AUTH_TOKEN_COOKIE, { path: "/" });
}
