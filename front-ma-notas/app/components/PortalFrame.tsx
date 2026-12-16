import type { ReactNode } from "react";

type PortalFrameProps = {
  title?: string;
  children: ReactNode;
};

export default function PortalFrame({ title, children }: PortalFrameProps) {
  return (
    <div className="mx-auto w-full max-w-3xl px-6 py-10">
      {title ? (
        <div className="mb-8">
          <p className="text-sm text-(--ma-muted)">{"// página"}</p>
          <p className="mt-1 font-serif text-3xl font-semibold tracking-tight text-(--ma-ink)">
            {title}
          </p>
        </div>
      ) : null}
      {children}
    </div>
  );
}
