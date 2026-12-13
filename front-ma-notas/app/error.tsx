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
      <div className="border border-[#999] bg-white p-4 shadow-[2px_2px_8px_rgba(0,0,0,0.15)]">
        <h1 className="font-serif text-xl text-black">Algo deu errado</h1>
        <p className="mt-2 text-sm text-[#555]">
          {error.message || "Não foi possível carregar esta página."}
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-4 text-sm">
          <button
            type="button"
            onClick={reset}
            className="cursor-pointer border border-[#163a8a] bg-gradient-to-b from-[#3b82f6] to-[#1d4ed8] px-3 py-1.5 font-bold text-white"
          >
            Tentar de novo
          </button>
          <Link href="/">Voltar ao início</Link>
        </div>
      </div>
    </PortalFrame>
  );
}
