import Link from "next/link";
import PortalFrame from "./PortalFrame";

type MediaNotFoundProps = {
  kindLabel: string;
};

export default function MediaNotFound({ kindLabel }: MediaNotFoundProps) {
  return (
    <PortalFrame title={kindLabel}>
      <div className="border border-(--ma-line) bg-(--ma-surface) p-4 shadow-(--ma-card-shadow)">
        <h1 className="font-serif text-xl text-(--ma-ink)">Não encontrado</h1>
        <p className="mt-2 text-sm text-(--ma-muted)">
          Este item não existe ou não está mais disponível na API.
        </p>
        <p className="mt-4 text-sm">
          <Link href="/#search">Voltar à busca</Link>
        </p>
      </div>
    </PortalFrame>
  );
}
