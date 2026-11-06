"use client";

import { Toggle } from "@/components/ui/toggle";
import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

const STORAGE_KEY = "theme";

function applyTheme(dark: boolean) {
  document.documentElement.classList.toggle("dark", dark);
  localStorage.setItem(STORAGE_KEY, dark ? "dark" : "light");
}

export default function ThemeToggle() {
  const [dark, setDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  function onToggle() {
    const next = !dark;
    setDark(next);
    applyTheme(next);
  }

  if (!mounted) {
    return (
      <Toggle
        size="sm"
        aria-label="Alternar modo escuro"
        className="pointer-events-none opacity-0"
        pressed={false}
      >
        <Moon />
      </Toggle>
    );
  }

  return (
    <Toggle
      size="sm"
      pressed={dark}
      onClick={onToggle}
      aria-label={dark ? "Desativar modo escuro" : "Ativar modo escuro"}
    >
      {dark ? <Sun /> : <Moon />}
    </Toggle>
  );
}
