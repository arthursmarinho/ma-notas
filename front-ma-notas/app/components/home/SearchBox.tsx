"use client";

import { Search } from "lucide-react";
import { SEARCH_CATEGORIES, type useMediaSearch } from "@/hooks/useMediaSearch";

export type MediaSearchState = ReturnType<typeof useMediaSearch>;

export default function SearchBox({
  search,
  placeholder = "Livro, filme, música, vídeo…",
}: {
  search: MediaSearchState;
  placeholder?: string;
}) {
  return (
    <div>
      <label
        htmlFor={search.inputId}
        className="flex items-center gap-3 rounded-2xl border border-(--ma-line) bg-(--ma-surface) px-2 shadow-(--ma-card-shadow) focus-within:border-(--ma-accent)"
      >
        <Search className="ml-2 size-5 shrink-0 text-(--ma-muted)" />
        <span className="sr-only">Buscar</span>
        <input
          id={search.inputId}
          value={search.query}
          onChange={(event) => search.setQuery(event.target.value)}
          placeholder={placeholder}
          autoComplete="off"
          className="h-14 w-full min-w-0 rounded-none border-0 bg-transparent px-1 text-sm text-(--ma-ink) outline-none placeholder:text-(--ma-muted)"
        />
      </label>

      <div className="mt-3 flex flex-wrap justify-center gap-2 lg:justify-start">
        {SEARCH_CATEGORIES.map((item) => {
          const on = search.category === item.value;
          return (
            <button
              key={item.value}
              type="button"
              aria-pressed={on}
              onClick={() => search.setCategory(item.value)}
              className={`cursor-pointer rounded-full border px-3 py-1 text-xs ${
                on
                  ? "border-(--ma-accent) bg-(--ma-accent) text-(--ma-ink-inverse)"
                  : "border-(--ma-line) bg-(--ma-surface) text-(--ma-muted) hover:text-(--ma-ink)"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
