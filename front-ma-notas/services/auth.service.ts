import type {
  AuthCredentials,
  AuthResponse,
  AuthUser,
} from "@/app/interfaces/auth.interface";
import api from "./api";

export async function login(credentials: AuthCredentials): Promise<AuthResponse> {
  const response = await api.post<AuthResponse>("/auth/login", credentials);
  return response.data;
}

export async function register(
  credentials: AuthCredentials,
): Promise<AuthResponse> {
  const response = await api.post<AuthResponse>("/auth/register", credentials);
  return response.data;
}

export async function fetchCurrentUser(): Promise<AuthUser> {
  const response = await api.get<AuthUser>("/auth/me");
  return response.data;
}
