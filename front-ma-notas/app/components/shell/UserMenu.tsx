"use client";

import Link from "next/link";
import { Menu } from "@base-ui/react/menu";
import {
  ChevronDown,
  ChevronRight,
  LogIn,
  LogOut,
  Moon,
  User,
  UserPlus,
  type LucideIcon,
} from "lucide-react";
import type { ReactNode } from "react";
import { useAuth } from "@/app/providers/AuthProvider";
import { useDarkMode } from "@/hooks/useDarkMode";

const ITEM_CLASS =
  "flex w-full cursor-pointer items-center gap-3 rounded-lg px-2.5 py-2 text-left text-sm text-(--ma-ink) no-underline outline-none select-none data-highlighted:bg-(--ma-surface-alt) data-highlighted:text-(--ma-ink)";

const SEPARATOR_CLASS = "my-1 h-px bg-(--ma-line)";

function Avatar({ name, size }: { name: string | undefined; size: "sm" | "lg" }) {
  const initial = (name?.trim()[0] ?? "").toUpperCase();
  const dimensions = size === "lg" ? "size-10 text-base" : "size-7 text-xs";

  return (
    <span
      aria-hidden
      className={`inline-flex shrink-0 items-center justify-center rounded-full bg-(--ma-accent) font-bold text-(--ma-ink-inverse) ${dimensions}`}
    >
      {initial || <User className="size-4" />}
    </span>
  );
}

function ItemContent({
  icon: Icon,
  label,
  trailing,
}: {
  icon: LucideIcon;
  label: string;
  trailing?: ReactNode;
}) {
  return (
    <>
      <Icon className="size-4 shrink-0 text-(--ma-muted)" />
      <span className="flex-1">{label}</span>
      {trailing}
    </>
  );
}

const CHEVRON = <ChevronRight className="size-4 text-(--ma-muted)" />;

export default function UserMenu() {
  const { user, status, logout } = useAuth();
  const { isDark, setDark } = useDarkMode();
  const name = user?.username;

  if (status === "loading") {
    return (
      <span className="inline-block h-10 w-28 animate-pulse rounded-full bg-(--ma-surface-alt)" />
    );
  }

  return (
    <Menu.Root>
      <Menu.Trigger
        aria-label={name ? `Menu de ${name}` : "Menu da conta"}
        className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border border-(--ma-line) bg-(--ma-surface)/90 py-1 pr-3 pl-1.5 text-sm text-(--ma-ink) shadow-(--ma-card-shadow) backdrop-blur hover:bg-(--ma-surface-alt) data-popup-open:bg-(--ma-surface-alt)"
      >
        <Avatar name={name} size="sm" />
        <span className="hidden max-w-28 truncate sm:inline">{name ?? "Entrar"}</span>
        <ChevronDown className="size-4 text-(--ma-muted)" />
      </Menu.Trigger>

      <Menu.Portal>
        <Menu.Positioner align="end" sideOffset={8} className="z-50">
          <Menu.Popup className="w-64 origin-(--transform-origin) rounded-2xl border border-(--ma-line) bg-(--ma-surface) p-1.5 text-(--ma-ink) shadow-(--ma-pop-shadow) outline-none transition-[transform,opacity] data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0">
            <div className="flex items-center gap-3 px-2.5 pt-2 pb-3">
              <span className="relative">
                <Avatar name={name} size="lg" />
                {user ? (
                  <span className="absolute right-0 bottom-0 size-3 rounded-full border-2 border-(--ma-surface) bg-emerald-500" />
                ) : null}
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold">{name ?? "Visitante"}</p>
                <p className="truncate text-xs text-(--ma-muted)">
                  {user ? "Online" : "Não conectado"}
                </p>
              </div>
            </div>

            <Menu.Separator className={SEPARATOR_CLASS} />

            {user ? (
              <Menu.Group>
                <Menu.LinkItem render={<Link href="/perfil" />} className={ITEM_CLASS}>
                  <ItemContent icon={User} label="Meu perfil" trailing={CHEVRON} />
                </Menu.LinkItem>
              </Menu.Group>
            ) : (
              <Menu.Group>
                <Menu.LinkItem render={<Link href="/login" />} className={ITEM_CLASS}>
                  <ItemContent icon={LogIn} label="Entrar" trailing={CHEVRON} />
                </Menu.LinkItem>
                <Menu.LinkItem render={<Link href="/register" />} className={ITEM_CLASS}>
                  <ItemContent
                    icon={UserPlus}
                    label="Criar conta"
                    trailing={
                      <span className="rounded-md bg-(--ma-accent-soft) px-1.5 py-0.5 text-[11px] font-medium text-(--ma-accent)">
                        Grátis
                      </span>
                    }
                  />
                </Menu.LinkItem>
              </Menu.Group>
            )}

            <Menu.Separator className={SEPARATOR_CLASS} />

            <Menu.CheckboxItem
              checked={isDark}
              onCheckedChange={setDark}
              closeOnClick={false}
              className={`group ${ITEM_CLASS}`}
            >
              <ItemContent
                icon={Moon}
                label="Modo escuro"
                trailing={
                  <span
                    aria-hidden
                    className="relative h-5 w-9 shrink-0 rounded-full bg-(--ma-line-strong) transition-colors group-data-checked:bg-(--ma-accent)"
                  >
                    <span className="absolute top-0.5 left-0.5 size-4 rounded-full bg-(--ma-surface) shadow-sm transition-transform group-data-checked:translate-x-4" />
                  </span>
                }
              />
            </Menu.CheckboxItem>

            {user ? (
              <>
                <Menu.Separator className={SEPARATOR_CLASS} />
                <Menu.Item
                  onClick={logout}
                  className={`${ITEM_CLASS} text-(--ma-danger) data-highlighted:text-(--ma-danger)`}
                >
                  <LogOut className="size-4 shrink-0" />
                  Sair
                </Menu.Item>
              </>
            ) : null}
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  );
}
