import Link from "next/link";
import PortalFrame from "@/app/components/PortalFrame";

export default function NotFound() {
  return (
    <PortalFrame title="MA-REVIEWS">
      <div className="border border-(--ma-line) bg-(--ma-surface) p-4 shadow-(--ma-card-shadow)">
        <h1 className="font-serif text-xl text-(--ma-ink)">Página não encontrada</h1>
        <p className="mt-2 text-sm text-(--ma-muted)">
          O endereço que você pediu não existe neste portal.
        </p>
        <p className="mt-4 text-sm">
          <Link href="/">Voltar ao início</Link>
        </p>
      </div>
    </PortalFrame>
  );
}
