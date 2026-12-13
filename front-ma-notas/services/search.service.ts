import type {
  MediaSearchCategory,
  MediaSearchResponse,
} from "@/app/interfaces/search.interface";
import api from "./api";

export async function search(
  query: string,
  type: MediaSearchCategory = "all",
  signal?: AbortSignal,
): Promise<MediaSearchResponse> {
  const response = await api.get<MediaSearchResponse>("/search", {
    params: {
      q: query.trim(),
      type,
    },
    signal,
  });

  return response.data;
}
