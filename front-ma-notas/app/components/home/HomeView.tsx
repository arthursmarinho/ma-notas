"use client";

import Link from "next/link";
import { useAuth } from "@/app/providers/AuthProvider";
import { useMediaSearch } from "@/hooks/useMediaSearch";
import ShelfMiniList from "../shell/ShelfMiniList";
import QuickLogin from "./QuickLogin";
import RecommendationWidget from "./RecommendationWidget";
import SearchBox from "./SearchBox";
import SearchResults from "./SearchResults";

const STICKERS = [
  { emoji: "📚", label: "livros", rotate: "-rotate-6" },
  { emoji: "🎬", label: "filmes", rotate: "rotate-3" },
  { emoji: "🎧", label: "músicas", rotate: "-rotate-2" },
  { emoji: "▶️", label: "vídeos", rotate: "rotate-6" },
];

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <h2 className="text-sm text-(--ma-muted)">{"// "}{children}</h2>;
}

export default function HomeView() {
  const search = useMediaSearch();
  const { user, isAuthenticated } = useAuth();

  return (
    <div className="mx-auto grid max-w-6xl gap-10 px-6 py-8 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-14">
      <div className="min-w-0">
        <section className="flex flex-col items-center gap-7 text-center lg:items-start lg:pt-6 lg:text-left">
          <div className="flex gap-3">
            {STICKERS.map((sticker) => (
              <span
                key={sticker.label}
                title={sticker.label}
                className={`flex size-14 items-center justify-center rounded-2xl border border-(--ma-line) bg-(--ma-surface) text-2xl shadow-(--ma-card-shadow) transition-transform hover:rotate-0 sm:size-16 sm:text-3xl ${sticker.rotate}`}
              >
                {sticker.emoji}
              </span>
            ))}
          </div>

          <div>
            <p className="text-sm text-(--ma-muted)">
              olá{user ? `, ${user.username}` : ""} 👋
            </p>
            <h1 className="mt-3 font-serif text-4xl leading-tight font-semibold tracking-tight text-(--ma-ink) sm:text-5xl">
              Um diário do que você <span className="text-(--ma-accent)">lê</span>,{" "}
              <span className="text-(--ma-accent)">assiste</span> e{" "}
              <span className="text-(--ma-accent)">ouve</span>.
            </h1>
            <p className="mt-4 max-w-lg text-sm leading-7 text-(--ma-muted)">
              Busque qualquer coisa, salve na estante e escreva o que achou. Simples
              assim.
            </p>
          </div>

          <div id="search" className="w-full max-w-xl">
            <SearchBox search={search} />
          </div>
        </section>

        <div className="mt-6">
          <SearchResults search={search} />
        </div>
      </div>

      <aside className="flex min-w-0 flex-col gap-6 lg:sticky lg:top-24 lg:self-start">
        <RecommendationWidget />

        <section>
          <div className="mb-3 flex items-baseline justify-between">
            <SectionLabel>estante</SectionLabel>
            {isAuthenticated ? (
              <Link href="/perfil#estante" className="text-sm">
                ver tudo →
              </Link>
            ) : null}
          </div>
          <div className="rounded-3xl border border-(--ma-line) bg-(--ma-surface) p-3 shadow-(--ma-card-shadow)">
            <ShelfMiniList limit={4} />
          </div>
        </section>

        {!isAuthenticated ? (
          <section>
            <div className="mb-3">
              <SectionLabel>entrar</SectionLabel>
            </div>
            <QuickLogin />
          </section>
        ) : null}
      </aside>
    </div>
  );
}
