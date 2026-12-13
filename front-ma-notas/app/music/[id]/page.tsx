import type { Metadata } from "next";
import { notFound } from "next/navigation";
import MediaDetailView from "@/app/components/MediaDetailView";
import { loadMediaDetail } from "@/lib/load-media-detail";
import {
  getMusicDetail,
  type MusicKind,
} from "@/services/media-detail.service";

type MusicPageProps = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ kind?: string }>;
};

function resolveMusicKind(kind?: string): MusicKind | null {
  if (!kind || kind === "album") return "album";
  if (kind === "track") return "track";
  return null;
}

export async function generateMetadata({
  params,
  searchParams,
}: MusicPageProps): Promise<Metadata> {
  const { id } = await params;
  const { kind } = await searchParams;
  const musicKind = resolveMusicKind(kind);
  if (!musicKind) return { title: "Música" };

  try {
    const item = await getMusicDetail(id, musicKind);
    return { title: item.title };
  } catch {
    return { title: musicKind === "track" ? "Faixa" : "Álbum" };
  }
}

export default async function MusicPage({
  params,
  searchParams,
}: MusicPageProps) {
  const { id } = await params;
  const { kind } = await searchParams;
  const musicKind = resolveMusicKind(kind);

  if (!musicKind) {
    notFound();
  }

  const item = await loadMediaDetail(() => getMusicDetail(id, musicKind));
  return <MediaDetailView item={item} />;
}
