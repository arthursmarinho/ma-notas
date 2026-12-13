"use client";

import Link from "next/link";
import { Lock } from "lucide-react";
import { useAuth } from "@/app/providers/AuthProvider";

export default function Navbar() {
  const { user, status, isAuthenticated, logout } = useAuth();

  return (
    <header className="border-b border-black bg-black text-[11px] text-white">
      <div className="mx-auto flex h-7 w-full max-w-[980px] items-center justify-between gap-3 px-2 sm:px-3">
        <nav className="flex flex-wrap items-center gap-x-3 gap-y-0.5">
          <Link href="/" className="text-white no-underline hover:underline">
            Home
          </Link>
          <Link
            href="/#search"
            className="text-white no-underline hover:underline"
          >
            Buscar
          </Link>
          <Link
            href="/perfil"
            className="text-white no-underline hover:underline"
          >
            Estante
          </Link>
          <span className="hidden text-white/50 sm:inline">Shop</span>
          <span className="hidden text-white/50 sm:inline">Mailing List</span>
        </nav>

        <div className="flex items-center gap-2">
          {status === "loading" ? (
            <span className="text-white/60">…</span>
          ) : isAuthenticated && user ? (
            <>
              <Link
                href="/perfil"
                className="text-white no-underline hover:underline"
              >
                {user.username}
              </Link>
              <button
                type="button"
                onClick={logout}
                className="cursor-pointer border-0 bg-transparent p-0 text-[11px] text-white underline"
              >
                Logout
              </button>
            </>
          ) : (
            <Link
              href="/login"
              className="inline-flex items-center gap-1 text-white no-underline hover:underline"
            >
              <Lock className="size-3" />
              Login / Register
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
