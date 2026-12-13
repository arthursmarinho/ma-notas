import type { MediaType } from "@/app/interfaces/search.interface";
import type {
  ShelfEntry,
  ShelfStatus,
  UpsertShelfPayload,
} from "@/app/interfaces/shelf.interface";
import api from "./api";

export async function getShelfItem(
  type: MediaType,
  externalId: string,
): Promise<ShelfEntry | null> {
  const response = await api.get<ShelfEntry | null>("/shelf/item", {
    params: { type, externalId },
  });
  return response.data;
}

export async function upsertShelf(
  payload: UpsertShelfPayload,
): Promise<ShelfEntry> {
  const response = await api.put<ShelfEntry>("/shelf", payload);
  return response.data;
}

export async function listShelf(
  status?: ShelfStatus,
): Promise<ShelfEntry[]> {
  const response = await api.get<ShelfEntry[]>("/shelf", {
    params: status ? { status } : undefined,
  });
  return response.data;
}
