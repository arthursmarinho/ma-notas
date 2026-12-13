"use client";

import MediaDetailError from "@/app/components/MediaDetailError";

export default function Error(props: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return <MediaDetailError {...props} />;
}
