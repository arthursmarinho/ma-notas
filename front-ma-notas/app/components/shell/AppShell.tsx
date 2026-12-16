"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import UserMenu from "./UserMenu";
import { NAV_LINKS } from "./nav-links";

export default function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-4 z-30 grid grid-cols-[1fr_auto_1fr] items-center gap-3 px-4 sm:px-5">
        <Link
          href="/"
          className="hidden justify-self-start font-serif text-lg font-semibold tracking-tight text-(--ma-ink) no-underline hover:opacity-70 sm:block"
        >
          ma<span className="text-(--ma-accent)">.</span>reviews
        </Link>

        <nav className="col-start-2 flex items-center gap-1 rounded-full border border-(--ma-line) bg-(--ma-surface)/90 p-1.5 shadow-(--ma-card-shadow) backdrop-blur">
          {NAV_LINKS.map((link) => {
            const active = link.match(pathname);
            return (
              <Link
                key={link.label}
                href={link.href}
                className={`rounded-full px-3 py-1.5 text-xs no-underline sm:text-sm ${
                  active
                    ? "bg-(--ma-surface-alt) text-(--ma-ink)"
                    : "text-(--ma-muted) hover:text-(--ma-ink)"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="col-start-3 justify-self-end">
          <UserMenu />
        </div>
      </header>

      <main className="flex-1 pt-6">{children}</main>

      <footer className="mx-auto w-full max-w-6xl px-6 py-10 text-xs text-(--ma-muted)">
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-(--ma-line) pt-6">
          <span>© MA-Reviews</span>
          <span>Feito com Next.js, NestJS e muito café ☕</span>
        </div>
      </footer>
    </div>
  );
}
