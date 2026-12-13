"use client";

import { useEffect, useMemo, useState } from "react";
import { useAuth } from "@/app/providers/AuthProvider";
import type { ShelfEntry } from "@/app/interfaces/shelf.interface";
import { listShelf } from "@/services/shelf.service";

export function useHomeShelf(limit = 8) {
  const { isAuthenticated, status: authStatus } = useAuth();
  const [entries, setEntries] = useState<ShelfEntry[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (authStatus === "loading") return;

    if (!isAuthenticated) {
      setEntries([]);
      setError(null);
      setLoading(false);
      return;
    }

    let cancelled = false;
    setLoading(true);
    setError(null);

    listShelf()
      .then((data) => {
        if (!cancelled) setEntries(data);
      })
      .catch(() => {
        if (!cancelled) {
          setEntries([]);
          setError("Não deu pra carregar a estante.");
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [isAuthenticated, authStatus]);

  const preview = useMemo(() => entries.slice(0, limit), [entries, limit]);

  return {
    isAuthenticated,
    authStatus,
    entries,
    preview,
    loading: authStatus === "loading" || loading,
    error,
  };
}
