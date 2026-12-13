import type { Metadata } from "next";
import MediaDetailView from "@/app/components/MediaDetailView";
import { loadMediaDetail } from "@/lib/load-media-detail";
import { getBookDetail } from "@/services/media-detail.service";

type BookPageProps = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({
  params,
}: BookPageProps): Promise<Metadata> {
  const { id } = await params;
  try {
    const item = await getBookDetail(id);
    return { title: item.title };
  } catch {
    return { title: "Livro" };
  }
}

export default async function BookPage({ params }: BookPageProps) {
  const { id } = await params;
  const item = await loadMediaDetail(() => getBookDetail(id));
  return <MediaDetailView item={item} />;
}
