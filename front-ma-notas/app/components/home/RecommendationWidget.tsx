"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";
import { Dialog } from "@base-ui/react/dialog";
import {
  BookOpen,
  Clapperboard,
  Music2,
  Sparkles,
  Star,
  X,
  type LucideIcon,
} from "lucide-react";
import type {
  Recommendation,
  RecommendationCategory,
  RecommendationContext,
} from "@/app/interfaces/recommendation.interface";
import { useRecommendations } from "@/hooks/useRecommendations";
import { mediaTypeLabel } from "@/lib/media-routes";

const CATEGORY_OPTIONS: Array<{
  value: RecommendationCategory;
  label: string;
  icon: LucideIcon;
}> = [
  { value: "movies", label: "Filme", icon: Clapperboard },
  { value: "music", label: "Música", icon: Music2 },
  { value: "books", label: "Livro", icon: BookOpen },
];

const PRIMARY_BUTTON =
  "cursor-pointer rounded-full bg-(--ma-ink) font-semibold text-(--ma-ink-inverse) hover:-translate-y-0.5 disabled:opacity-60";

function streamingLinks(title: string, artist: string | null | undefined) {
  const term = encodeURIComponent([title, artist].filter(Boolean).join(" "));
  return [
    {
      label: "YouTube",
      href: `https://www.youtube.com/results?search_query=${term}`,
      className:
        "border-[#8b0000] from-[#ff4d4d] to-[#cc0000] shadow-[0_2px_0_#8b0000]",
    },
    {
      label: "Apple Music",
      href: `https://music.apple.com/search?term=${term}`,
      className:
        "border-[#a3123a] from-[#ff5c8a] to-[#e0245e] shadow-[0_2px_0_#a3123a]",
    },
    {
      label: "Spotify",
      href: `https://open.spotify.com/search/${term}`,
      className:
        "border-[#14702f] from-[#3fdc6e] to-[#1aa34a] shadow-[0_2px_0_#14702f]",
    },
  ];
}

const MOOD_MAX_LENGTH = 140;

const MOOD_SHORTCUTS = [
  { emoji: "☕", label: "cozy" },
  { emoji: "🛋️", label: "confortável" },
  { emoji: "👻", label: "terror" },
  { emoji: "😂", label: "pra rir" },
  { emoji: "😢", label: "pra chorar" },
  { emoji: "⚡", label: "animado" },
  { emoji: "🌧️", label: "nostálgico" },
];

function moodHas(mood: string, label: string): boolean {
  return mood
    .split(",")
    .some((part) => part.trim().toLocaleLowerCase("pt-BR") === label);
}

function toggleMood(mood: string, label: string): string {
  const parts = mood
    .split(",")
    .map((part) => part.trim())
    .filter(Boolean);
  const next = moodHas(mood, label)
    ? parts.filter((part) => part.toLocaleLowerCase("pt-BR") !== label)
    : [...parts, label];
  return next.join(", ").slice(0, MOOD_MAX_LENGTH);
}

const FEEDBACK_MAX_LENGTH = 200;

const FEEDBACK_SHORTCUTS = [
  "já conheço",
  "muito pesado",
  "muito leve",
  "não é meu estilo",
  "quero algo mais novo",
];

function SuggestionFeedback({
  onRefine,
}: {
  onRefine: (feedback: string) => void;
}) {
  const [answer, setAnswer] = useState<"yes" | "no" | null>(null);
  const [feedback, setFeedback] = useState("");

  if (answer === "yes") {
    return (
      <p className="mt-3 rounded-xl bg-(--ma-accent-soft) px-3 py-2 text-xs text-(--ma-accent)">
        Que bom! Aproveite 🎉
      </p>
    );
  }

  return (
    <div className="mt-3 rounded-xl border border-(--ma-line) p-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs font-semibold text-(--ma-ink)">
          Essa sugestão fez sentido?
        </p>
        <div className="flex gap-1.5" role="group" aria-label="Avaliar sugestão">
          {(
            [
              { value: "yes", label: "👍 Sim" },
              { value: "no", label: "👎 Não" },
            ] as const
          ).map((option) => (
            <button
              key={option.value}
              type="button"
              aria-pressed={answer === option.value}
              onClick={() => setAnswer(option.value)}
              className={`cursor-pointer rounded-full border px-3 py-1 text-xs ${
                answer === option.value
                  ? "border-(--ma-accent) bg-(--ma-accent-soft) text-(--ma-accent)"
                  : "border-(--ma-line) text-(--ma-muted) hover:text-(--ma-ink)"
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      {answer === "no" ? (
        <form
          className="mt-3"
          onSubmit={(event) => {
            event.preventDefault();
            onRefine(feedback);
          }}
        >
          <label
            htmlFor="recommendation-feedback"
            className="mb-1.5 block text-xs text-(--ma-muted)"
          >
            O que podemos melhorar? (opcional)
          </label>
          <textarea
            id="recommendation-feedback"
            rows={2}
            maxLength={FEEDBACK_MAX_LENGTH}
            value={feedback}
            onChange={(event) => setFeedback(event.target.value)}
            placeholder="ex.: já vi esse, queria algo mais leve e curto"
            className="w-full resize-none rounded-xl border border-(--ma-line) bg-(--ma-surface-alt) px-3 py-2 text-sm text-(--ma-ink) outline-none placeholder:text-(--ma-muted) focus:border-(--ma-accent)"
          />
          <div className="mt-2 flex flex-wrap gap-1.5">
            {FEEDBACK_SHORTCUTS.map((shortcut) => (
              <button
                key={shortcut}
                type="button"
                onClick={() =>
                  setFeedback((current) =>
                    (current.trim() ? `${current.trim()}, ${shortcut}` : shortcut).slice(
                      0,
                      FEEDBACK_MAX_LENGTH,
                    ),
                  )
                }
                className="cursor-pointer rounded-full border border-(--ma-line) px-2.5 py-1 text-xs text-(--ma-muted) hover:text-(--ma-ink)"
              >
                {shortcut}
              </button>
            ))}
          </div>
          <button
            type="submit"
            className={`mt-3 w-full px-3 py-2 text-xs ${PRIMARY_BUTTON}`}
          >
            Sugerir outra coisa
          </button>
        </form>
      ) : null}
    </div>
  );
}

function formatContext(context: RecommendationContext): string {
  const weather = context.weather
    ? ` · ${context.weather.temperatureC}°C, ${context.weather.condition}`
    : "";
  const mood = context.mood ? ` · “${context.mood}”` : "";
  return `${context.hour}h${weather}${mood}`;
}

function RecommendationCard({
  recommendation,
}: {
  recommendation: Recommendation;
}) {
  const { item, reason } = recommendation;
  const year = item.releaseDate?.slice(0, 4);
  const isMusic = item.type === "MUSIC_TRACK" || item.type === "MUSIC_ALBUM";

  return (
    <div className="border border-(--ma-line-soft) bg-(--ma-surface-alt) p-3">
      <div className="flex gap-3">
        <span className="relative h-36 w-24 shrink-0 overflow-hidden border border-(--ma-line) bg-(--ma-surface-alt) shadow-(--ma-card-shadow)">
          {item.imageUrl ? (
            <Image
              src={item.imageUrl}
              alt={item.title}
              fill
              className="object-cover"
              sizes="96px"
              unoptimized
            />
          ) : null}
        </span>

        <div className="min-w-0">
          <p className="font-serif text-lg font-bold leading-tight text-(--ma-ink)">
            {item.title}
          </p>
          <p className="mt-1 text-xs text-(--ma-muted)">
            {mediaTypeLabel(item.type)}
            {item.creator ? ` · ${item.creator}` : ""}
            {year ? ` · ${year}` : ""}
          </p>
          {item.externalRating ? (
            <p className="mt-1 flex items-center gap-1 text-xs text-(--ma-muted)">
              <Star className="size-3 fill-(--ma-highlight) text-(--ma-highlight-ink)" />
              {item.externalRating.toFixed(1)}
            </p>
          ) : null}
          <p className="mt-2 border border-(--ma-highlight-line) bg-(--ma-highlight-soft) px-2 py-1 text-xs italic leading-snug text-(--ma-ink)">
            “{reason}”
          </p>
        </div>
      </div>

      {item.description ? (
        <p className="mt-3 line-clamp-4 text-xs leading-relaxed text-(--ma-muted)">
          {item.description}
        </p>
      ) : null}

      {isMusic ? (
        <div className="mt-3 grid grid-cols-3 gap-2">
          {streamingLinks(item.title, item.creator).map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`border bg-gradient-to-b px-2 py-1.5 text-center text-[11px] font-bold text-(--ma-ink-inverse) no-underline ${link.className}`}
            >
              {link.label}
            </a>
          ))}
        </div>
      ) : null}
    </div>
  );
}

function RecommendationDialog({
  triggerClassName,
  children,
}: {
  triggerClassName: string;
  children: ReactNode;
}) {
  const recommendations = useRecommendations();
  const { category, context, current, position, total, loading, error } =
    recommendations;
  const [mood, setMood] = useState("");

  return (
    <Dialog.Root>
      <Dialog.Trigger className={triggerClassName}>
        {children}
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-40 bg-(--ma-panel)/50" />
        <Dialog.Popup className="fixed top-1/2 left-1/2 z-50 w-[calc(100%-1.5rem)] max-w-md -translate-x-1/2 -translate-y-1/2 border border-(--ma-line-strong) bg-(--ma-surface) text-(--ma-ink) shadow-(--ma-pop-shadow) outline-none">
          <div className="flex items-center justify-between border-b border-(--ma-line-strong) bg-(--ma-panel) px-3 py-2">
            <Dialog.Title className="flex items-center gap-2 font-serif text-sm tracking-wide text-(--ma-ink-inverse)">
              <Sparkles className="size-4 text-(--ma-highlight)" />O que você quer
              agora?
            </Dialog.Title>
            <Dialog.Close
              aria-label="Fechar"
              className="cursor-pointer border border-(--ma-panel-line) bg-(--ma-panel-hi) p-0.5 text-(--ma-panel-muted) hover:bg-(--ma-panel-hi) hover:text-(--ma-ink-inverse)"
            >
              <X className="size-3.5" />
            </Dialog.Close>
          </div>

          <div className="max-h-[80vh] overflow-y-auto p-4">
            <Dialog.Description className="mb-4 text-xs text-(--ma-muted)">
              Conte como você está (se quiser) e escolha o que procura. Sem
              texto, a sugestão usa só a hora e o clima.
            </Dialog.Description>

            <div className="mb-5">
              <div className="mb-1.5 flex items-baseline justify-between">
                <label
                  htmlFor="recommendation-mood"
                  className="text-xs font-semibold text-(--ma-ink)"
                >
                  Como você está se sentindo?{" "}
                  <span className="font-normal text-(--ma-muted)">(opcional)</span>
                </label>
                <span className="text-[11px] text-(--ma-muted) tabular-nums">
                  {mood.length}/{MOOD_MAX_LENGTH}
                </span>
              </div>
              <textarea
                id="recommendation-mood"
                rows={2}
                maxLength={MOOD_MAX_LENGTH}
                value={mood}
                onChange={(event) => setMood(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" && !event.shiftKey && category) {
                    event.preventDefault();
                    void recommendations.selectCategory(category, mood);
                  }
                }}
                placeholder="ex.: cansado, chovendo, quero algo cozy debaixo da coberta"
                className="w-full resize-none rounded-xl border border-(--ma-line) bg-(--ma-surface-alt) px-3 py-2 text-sm text-(--ma-ink) outline-none placeholder:text-(--ma-muted) focus:border-(--ma-accent)"
              />
              <div className="mt-2 flex flex-wrap gap-1.5">
                {MOOD_SHORTCUTS.map(({ emoji, label }) => {
                  const on = moodHas(mood, label);
                  return (
                    <button
                      key={label}
                      type="button"
                      aria-pressed={on}
                      onClick={() => setMood((current) => toggleMood(current, label))}
                      className={`cursor-pointer rounded-full border px-2.5 py-1 text-xs ${
                        on
                          ? "border-(--ma-accent) bg-(--ma-accent-soft) text-(--ma-accent)"
                          : "border-(--ma-line) text-(--ma-muted) hover:text-(--ma-ink)"
                      }`}
                    >
                      {emoji} {label}
                    </button>
                  );
                })}
              </div>
            </div>

            <p className="mb-1.5 text-xs font-semibold text-(--ma-ink)">
              Filme, música ou livro?
            </p>
            <div
              role="radiogroup"
              aria-label="Tipo de sugestão"
              className="grid grid-cols-3 gap-2"
            >
              {CATEGORY_OPTIONS.map(({ value, label, icon: Icon }) => {
                const selected = category === value;
                return (
                  <button
                    key={value}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    disabled={loading && selected}
                    onClick={() => recommendations.selectCategory(value, mood)}
                    className={`flex cursor-pointer flex-col items-center gap-1 border px-2 py-3 text-xs font-bold ${
                      selected
                        ? "border-(--ma-accent-strong) bg-gradient-to-b from-(--ma-accent-hi) to-(--ma-accent) text-(--ma-ink-inverse) shadow-(--ma-inset-shadow)"
                        : "border-(--ma-line) bg-gradient-to-b from-(--ma-surface) to-(--ma-surface-alt) text-(--ma-ink) hover:bg-(--ma-surface-alt)"
                    }`}
                  >
                    <Icon className="size-5" />
                    {label}
                  </button>
                );
              })}
            </div>

            <div className="mt-4" aria-live="polite">
              {loading ? (
                <p className="border border-(--ma-line-soft) bg-(--ma-surface-alt) p-4 text-center text-sm text-(--ma-muted)">
                  Pensando em algo pra você…
                </p>
              ) : error ? (
                <p className="text-sm text-(--ma-danger)">{error}</p>
              ) : current ? (
                <>
                  <RecommendationCard recommendation={current} />
                  <SuggestionFeedback
                    key={`${current.item.type}:${current.item.externalId}`}
                    onRefine={(feedback) => void recommendations.refine(feedback)}
                  />
                </>
              ) : null}
            </div>

            {current && !loading ? (
              <div className="mt-3 flex items-center justify-between gap-2">
                <p className="text-[11px] text-(--ma-muted)">
                  {context ? formatContext(context) : ""}
                  {total > 1 ? ` · ${position}/${total}` : ""}
                </p>
                {total > 1 ? (
                  <button
                    type="button"
                    onClick={recommendations.showNext}
                    className={`px-3 py-1.5 text-[11px] ${PRIMARY_BUTTON}`}
                  >
                    Próxima →
                  </button>
                ) : null}
              </div>
            ) : null}
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

export default function RecommendationWidget() {
  return (
    <section className="flex flex-col items-start gap-4 rounded-3xl border border-(--ma-line) bg-(--ma-surface) p-6 shadow-(--ma-card-shadow)">
      <div>
        <p className="text-xs text-(--ma-muted)">{"// sugestão"}</p>
        <p className="mt-1 font-serif text-xl font-semibold text-(--ma-ink)">
          Não sei o que ver ou ouvir
        </p>
        <p className="mt-1 text-sm text-(--ma-muted)">
          Baseado na sua hora e no clima de agora.
        </p>
      </div>
      <RecommendationDialog triggerClassName="shrink-0 cursor-pointer rounded-full bg-(--ma-ink) px-5 py-2.5 text-sm text-(--ma-ink-inverse) hover:-translate-y-0.5">
        Me sugira algo
      </RecommendationDialog>
    </section>
  );
}
