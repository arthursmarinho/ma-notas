import type { ProfileResponse } from "@/app/interfaces/profile.interface";
import api from "./api";

export async function fetchMyProfile(): Promise<ProfileResponse> {
  const response = await api.get<ProfileResponse>("/profile/me");
  return response.data;
}
