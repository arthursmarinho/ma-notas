import type { Metadata } from "next";
import MediaDetailView from "@/app/components/MediaDetailView";
import { loadMediaDetail } from "@/lib/load-media-detail";
import { getYoutubeDetail } from "@/services/media-detail.service";

type YoutubePageProps = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({
  params,
}: YoutubePageProps): Promise<Metadata> {
  const { id } = await params;
  try {
    const item = await getYoutubeDetail(id);
    return { title: item.title };
  } catch {
    return { title: "YouTube" };
  }
}

export default async function YoutubePage({ params }: YoutubePageProps) {
  const { id } = await params;
  const item = await loadMediaDetail(() => getYoutubeDetail(id));
  return <MediaDetailView item={item} />;
}
