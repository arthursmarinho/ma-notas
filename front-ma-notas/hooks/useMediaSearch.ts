"use client";

import { useEffect, useId, useState } from "react";
import { isAxiosError } from "axios";
import type {
  MediaSearchCategory,
  NormalizedMediaItem,
} from "@/app/interfaces/search.interface";
import { search } from "@/services/search.service";

export const SEARCH_CATEGORIES: {
  value: MediaSearchCategory;
  label: string;
}[] = [
  { value: "all", label: "Todos" },
  { value: "books", label: "Livros" },
  { value: "movies", label: "Filmes e Séries" },
  { value: "music", label: "Músicas" },
  { value: "youtube", label: "YouTube" },
];

function isAbortError(error: unknown): boolean {
  if (isAxiosError(error) && error.code === "ERR_CANCELED") return true;
  return error instanceof DOMException && error.name === "AbortError";
}

export function resolveSearchError(error: unknown): string {
  const fallback = "Não foi possível buscar. Tente de novo.";
  if (!isAxiosError(error)) return fallback;

  if (!error.response) {
    return "API indisponível. Confira se o backend está rodando.";
  }

  const message = (error.response?.data as { message?: unknown } | undefined)
    ?.message;
  if (typeof message === "string" && message.trim()) return message;
  if (Array.isArray(message) && message.length > 0) {
    return message
      .filter((part): part is string => typeof part === "string")
      .join(" ");
  }
  return fallback;
}

export function formatProviderWarning(errors: string[]): string {
  const labels = errors.map((error) => {
    if (error.includes("missing GOOGLE_API_KEY")) {
      return "Google (Books/YouTube) sem chave";
    }
    if (error.includes("missing THE_MOVIE_DB_API_KEY")) {
      return "TMDb sem chave";
    }
    if (error.startsWith("books:")) return "Livros";
    if (error.startsWith("movies:") || error.includes("movies returned")) {
      return "Filmes";
    }
    if (error.startsWith("series:") || error.includes("series returned")) {
      return "Séries";
    }
    if (error.startsWith("tracks:") || error.includes("tracks returned")) {
      return "Faixas";
    }
    if (error.startsWith("albums:") || error.includes("albums returned")) {
      return "Álbuns";
    }
    if (error.startsWith("youtube:") || error.includes("youtube returned")) {
      return "YouTube";
    }
    return error;
  });

  return `Alguns provedores falharam: ${[...new Set(labels)].join(", ")}.`;
}

export function useMediaSearch() {
  const inputId = useId();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<MediaSearchCategory>("all");
  const [results, setResults] = useState<NormalizedMediaItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [providerErrors, setProviderErrors] = useState<string[]>([]);
  const [cached, setCached] = useState(false);

  useEffect(() => {
    const trimmed = query.trim();

    if (!trimmed) {
      setResults([]);
      setError(null);
      setProviderErrors([]);
      setCached(false);
      setLoading(false);
      return;
    }

    const controller = new AbortController();
    let active = true;

    setLoading(true);
    setError(null);
    setResults([]);
    setProviderErrors([]);
    setCached(false);

    const timer = window.setTimeout(async () => {
      try {
        const data = await search(trimmed, category, controller.signal);
        if (!active) return;
        setResults(data.results);
        setProviderErrors(data.providerErrors ?? []);
        setCached(data.cached);
      } catch (err) {
        if (!active || isAbortError(err)) return;
        setResults([]);
        setProviderErrors([]);
        setCached(false);
        setError(resolveSearchError(err));
      } finally {
        if (active) setLoading(false);
      }
    }, 400);

    return () => {
      active = false;
      controller.abort();
      window.clearTimeout(timer);
    };
  }, [query, category]);

  useEffect(() => {
    function focusSearchInput() {
      if (window.location.hash === "#search") {
        document.getElementById(inputId)?.focus();
      }
    }
    focusSearchInput();
    window.addEventListener("hashchange", focusSearchInput);
    return () => window.removeEventListener("hashchange", focusSearchInput);
  }, [inputId]);

  const showEmpty =
    !loading && !error && query.trim().length > 0 && results.length === 0;

  return {
    inputId,
    query,
    setQuery,
    category,
    setCategory,
    results,
    loading,
    error,
    providerErrors,
    cached,
    showEmpty,
  };
}
