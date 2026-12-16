export type NavLink = {
  href: string;
  label: string;
  match: (pathname: string) => boolean;
};

export const NAV_LINKS: NavLink[] = [
  { href: "/", label: "Início", match: (path) => path === "/" },
  { href: "/#search", label: "Buscar", match: () => false },
  { href: "/perfil#estante", label: "Estante", match: () => false },
];
