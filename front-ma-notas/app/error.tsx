"use client";

import Link from "next/link";
import PortalFrame from "@/app/components/PortalFrame";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <PortalFrame title="Erro">
      <div className="border border-(--ma-line) bg-(--ma-surface) p-4 shadow-(--ma-card-shadow)">
        <h1 className="font-serif text-xl text-(--ma-ink)">Algo deu errado</h1>
        <p className="mt-2 text-sm text-(--ma-muted)">
          {error.message || "Não foi possível carregar esta página."}
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-4 text-sm">
          <button
            type="button"
            onClick={reset}
            className="cursor-pointer border border-(--ma-accent-strong) bg-gradient-to-b from-(--ma-accent-hi) to-(--ma-accent) px-3 py-1.5 font-bold text-(--ma-ink-inverse)"
          >
            Tentar de novo
          </button>
          <Link href="/">Voltar ao início</Link>
        </div>
      </div>
    </PortalFrame>
  );
}
