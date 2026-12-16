"use client";

import Link from "next/link";
import PortalFrame from "./PortalFrame";

type MediaDetailErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function MediaDetailError({
  error,
  reset,
}: MediaDetailErrorProps) {
  return (
    <PortalFrame title="Erro">
      <div className="border border-(--ma-line) bg-(--ma-surface) p-4 shadow-(--ma-card-shadow)">
        <h1 className="font-serif text-xl text-(--ma-ink)">
          Não foi possível carregar
        </h1>
        <p className="mt-2 text-sm text-(--ma-muted)">
          {error.message ||
            "Algo deu errado ao buscar os detalhes desta mídia."}
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-4 text-sm">
          <button
            type="button"
            onClick={reset}
            className="cursor-pointer border border-(--ma-accent-strong) bg-gradient-to-b from-(--ma-accent-hi) to-(--ma-accent) px-3 py-1.5 font-bold text-(--ma-ink-inverse)"
          >
            Tentar de novo
          </button>
          <Link href="/#search">Voltar à busca</Link>
        </div>
      </div>
    </PortalFrame>
  );
}
