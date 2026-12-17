"use client";

import { useRef, useState } from "react";
import type {
  Recommendation,
  RecommendationCategory,
  RecommendationContext,
} from "@/app/interfaces/recommendation.interface";
import { getRecommendations } from "@/services/recommendation.service";

const GEOLOCATION_TIMEOUT_MS = 6000;

type Coordinates = { lat: number; lon: number };

type Refinement = { rejectedTitle: string; feedback: string };

function requestCoordinates(): Promise<Coordinates | null> {
  if (typeof navigator === "undefined" || !navigator.geolocation) {
    return Promise.resolve(null);
  }

  return new Promise((resolve) => {
    navigator.geolocation.getCurrentPosition(
      (position) =>
        resolve({
          lat: Number(position.coords.latitude.toFixed(2)),
          lon: Number(position.coords.longitude.toFixed(2)),
        }),
      () => resolve(null),
      { timeout: GEOLOCATION_TIMEOUT_MS, maximumAge: 30 * 60 * 1000 },
    );
  });
}

export function useRecommendations() {
  const [category, setCategory] = useState<RecommendationCategory | null>(
    null,
  );
  const [recommendations, setRecommendations] = useState<Recommendation[]>(
    [],
  );
  const [context, setContext] = useState<RecommendationContext | null>(null);
  const [index, setIndex] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const coordinatesRef = useRef<Promise<Coordinates | null> | null>(null);
  const requestIdRef = useRef(0);

  const moodRef = useRef("");

  async function load(
    next: RecommendationCategory,
    mood: string,
    refinement: Refinement | null,
  ) {
    const requestId = ++requestIdRef.current;
    moodRef.current = mood;
    setCategory(next);
    setRecommendations([]);
    setIndex(0);
    setError(null);
    setLoading(true);

    coordinatesRef.current ??= requestCoordinates();

    try {
      const coordinates = await coordinatesRef.current;
      const response = await getRecommendations({
        category: next,
        hour: new Date().getHours(),
        ...coordinates,
        ...(mood.trim() ? { mood: mood.trim() } : {}),
        ...(refinement
          ? {
              rejectedTitle: refinement.rejectedTitle,
              ...(refinement.feedback.trim()
                ? { feedback: refinement.feedback.trim() }
                : {}),
            }
          : {}),
      });
      if (requestId !== requestIdRef.current) return;

      setContext(response.context);
      setRecommendations(response.recommendations);
      if (response.recommendations.length === 0) {
        setError("Nada encontrado agora. Tente de novo.");
      }
    } catch {
      if (requestId === requestIdRef.current) {
        setError("Não deu pra gerar sugestões agora.");
      }
    } finally {
      if (requestId === requestIdRef.current) setLoading(false);
    }
  }

  function selectCategory(next: RecommendationCategory, mood = "") {
    return load(next, mood, null);
  }

  function refine(feedback: string) {
    const rejected = recommendations[index];
    if (!category || !rejected) return Promise.resolve();
    return load(category, moodRef.current, {
      rejectedTitle: rejected.item.title,
      feedback,
    });
  }

  function showNext() {
    if (recommendations.length === 0) return;
    setIndex((current) => (current + 1) % recommendations.length);
  }

  return {
    category,
    context,
    current: recommendations[index] ?? null,
    position: index + 1,
    total: recommendations.length,
    loading,
    error,
    selectCategory,
    refine,
    showNext,
  };
}
