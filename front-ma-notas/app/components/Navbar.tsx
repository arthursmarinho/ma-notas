"use client";

import Link from "next/link";
import { Lock } from "lucide-react";
import { useAuth } from "@/app/providers/AuthProvider";

export default function Navbar() {
  const { user, status, isAuthenticated, logout } = useAuth();

  return (
    <header className="text-[16px] text-[#4db8ff]">
      <div className="mx-auto flex h-7 w-full max-w-[980px] items-center justify-between gap-3 px-2 sm:px-3">
        <nav className="flex flex-wrap items-center gap-x-3 gap-y-0.5">
          <Link href="/" >
            Home
          </Link>
          <Link href="/#search" >
            Buscar
          </Link>
          <Link href="/perfil" >
            Estante
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          {status === "loading" ? (
            <span className="opacity-60">…</span>
          ) : isAuthenticated && user ? (
            <>
              <Link href="/perfil" >
                {user.username}
              </Link>
              <button
                type="button"
                onClick={logout}
                className={`cursor-pointer border-0 p-0 text-[11px]`}
              >
                Logout
              </button>
            </>
          ) : (
            <Link
              href="/login"
              className={`inline-flex items-center gap-1`}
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
