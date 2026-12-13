"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { isAxiosError } from "axios";
import type { MediaDetailResponse } from "@/app/interfaces/search.interface";
import {
  SHELF_STATUS_OPTIONS,
  type ShelfStatus,
} from "@/app/interfaces/shelf.interface";
import { useAuth } from "@/app/providers/AuthProvider";
import { getShelfItem, upsertShelf } from "@/services/shelf.service";

type ShelfControlsProps = {
  item: MediaDetailResponse;
};

function resolveShelfError(error: unknown): string {
  const fallback = "Não foi possível atualizar a estante. Tente de novo.";
  if (!isAxiosError(error)) return fallback;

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

export default function ShelfControls({ item }: ShelfControlsProps) {
  const { isAuthenticated, status: authStatus } = useAuth();
  const pathname = usePathname();
  const loginHref = `/login?next=${encodeURIComponent(pathname)}`;

  const [currentStatus, setCurrentStatus] = useState<ShelfStatus | null>(null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (authStatus !== "authenticated") {
      setCurrentStatus(null);
      setLoading(false);
      setError(null);
      return;
    }

    let cancelled = false;

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const entry = await getShelfItem(item.type, item.externalId);
        if (!cancelled) {
          setCurrentStatus(entry?.status ?? null);
        }
      } catch (err) {
        if (!cancelled) {
          setError(resolveShelfError(err));
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    void load();
    return () => {
      cancelled = true;
    };
  }, [authStatus, item.type, item.externalId]);

  async function handleSelect(status: ShelfStatus) {
    if (saving || status === currentStatus) return;

    setSaving(true);
    setError(null);

    try {
      const entry = await upsertShelf({
        type: item.type,
        externalId: item.externalId,
        title: item.title,
        description: item.description ?? null,
        imageUrl: item.imageUrl ?? null,
        creator: item.creator ?? null,
        releaseDate: item.releaseDate ?? null,
        externalRating: item.externalRating ?? null,
        status,
      });
      setCurrentStatus(entry.status);
    } catch (err) {
      setError(resolveShelfError(err));
    } finally {
      setSaving(false);
    }
  }

  return (
    <section
      aria-labelledby="shelf-heading"
      className="border border-[#999] bg-white shadow-[2px_2px_8px_rgba(0,0,0,0.15)]"
    >
      <header className="border-b border-black bg-black px-3 py-2">
        <h2 id="shelf-heading" className="font-serif text-base text-white">
          Sua estante
        </h2>
      </header>

      <div className="p-3">
        <p className="text-sm text-[#555]">
          Marque o status deste título: quero consumir, em andamento ou
          concluído.
        </p>

        <div className="mt-3">
          {authStatus === "loading" || loading ? (
            <p className="text-sm text-[#555]">Carregando estante…</p>
          ) : !isAuthenticated ? (
            <div>
              <Link href={loginHref}>Entrar para salvar na estante</Link>
              <p className="mt-1 text-xs text-[#555]">
                Faça login para organizar seus itens.
              </p>
            </div>
          ) : (
            <div
              className="flex flex-wrap gap-1"
              role="group"
              aria-label="Status na estante"
            >
              {SHELF_STATUS_OPTIONS.map((option) => {
                const selected = currentStatus === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    disabled={saving}
                    aria-pressed={selected}
                    title={option.hint}
                    onClick={() => void handleSelect(option.value)}
                    className={`cursor-pointer border px-2 py-1.5 text-[11px] disabled:opacity-60 ${
                      selected
                        ? "border-[#1d4ed8] bg-[#1d4ed8] text-white"
                        : "border-[#999] bg-[#f5f5f5] text-black hover:bg-[#eee]"
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          )}

          {isAuthenticated && currentStatus && !loading ? (
            <p className="mt-2 text-xs text-[#555]">
              Status atual:{" "}
              <span className="font-bold text-black">
                {
                  SHELF_STATUS_OPTIONS.find(
                    (option) => option.value === currentStatus,
                  )?.label
                }
              </span>
            </p>
          ) : null}

          {error ? (
            <p role="alert" className="mt-2 text-sm text-[#cc0000]">
              {error}
            </p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
