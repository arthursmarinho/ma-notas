import type { Metadata } from "next";
import { notFound } from "next/navigation";
import MediaDetailView from "@/app/components/MediaDetailView";
import { loadMediaDetail } from "@/lib/load-media-detail";
import { getMovieOrSeriesDetail } from "@/services/media-detail.service";

type MoviePageProps = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ kind?: string }>;
};

export async function generateMetadata({
  params,
  searchParams,
}: MoviePageProps): Promise<Metadata> {
  const { id } = await params;
  const { kind } = await searchParams;
  if (kind && kind !== "movie" && kind !== "series") {
    return { title: "Filme" };
  }
  try {
    const item = await getMovieOrSeriesDetail(
      id,
      kind === "series" ? "series" : undefined,
    );
    return { title: item.title };
  } catch {
    return { title: kind === "series" ? "Série" : "Filme" };
  }
}

export default async function MoviePage({
  params,
  searchParams,
}: MoviePageProps) {
  const { id } = await params;
  const { kind } = await searchParams;

  if (kind && kind !== "movie" && kind !== "series") {
    notFound();
  }

  const item = await loadMediaDetail(() =>
    getMovieOrSeriesDetail(id, kind === "series" ? "series" : undefined),
  );

  return <MediaDetailView item={item} />;
}
