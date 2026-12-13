import { notFound } from "next/navigation";
import type { MediaDetailResponse } from "@/app/interfaces/search.interface";
import { isApiHttpError } from "@/lib/api";

export async function loadMediaDetail(
  loader: () => Promise<MediaDetailResponse>,
): Promise<MediaDetailResponse> {
  try {
    return await loader();
  } catch (error) {
    if (isApiHttpError(error) && error.status === 404) {
      notFound();
    }
    throw error;
  }
}
