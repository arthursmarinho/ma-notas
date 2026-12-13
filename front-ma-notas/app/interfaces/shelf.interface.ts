import type { MediaType } from "./search.interface";

export type ShelfStatus = "WANT_TO_CONSUME" | "IN_PROGRESS" | "COMPLETED";

export interface ShelfMediaItemSummary {
  id: number;
  type: MediaType;
  externalId: string;
  title: string;
  description: string | null;
  imageUrl: string | null;
  creator: string | null;
  releaseDate: string | null;
  externalRating: number | null;
}

export interface ShelfEntry {
  id: number;
  status: ShelfStatus;
  completedAt: string | null;
  createdAt: string;
  updatedAt: string;
  mediaItem: ShelfMediaItemSummary;
}

export interface UpsertShelfPayload {
  type: MediaType;
  externalId: string;
  title: string;
  description?: string | null;
  imageUrl?: string | null;
  creator?: string | null;
  releaseDate?: string | null;
  externalRating?: number | null;
  status: ShelfStatus;
}

export const SHELF_STATUS_OPTIONS: {
  value: ShelfStatus;
  label: string;
  hint: string;
}[] = [
  {
    value: "WANT_TO_CONSUME",
    label: "Quero consumir",
    hint: "Salvar na lista para depois",
  },
  {
    value: "IN_PROGRESS",
    label: "Em andamento",
    hint: "Estou acompanhando agora",
  },
  {
    value: "COMPLETED",
    label: "Concluído",
    hint: "Já terminei",
  },
];
