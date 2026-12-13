import Link from "next/link";
import PortalFrame from "./PortalFrame";

type MediaNotFoundProps = {
  kindLabel: string;
};

export default function MediaNotFound({ kindLabel }: MediaNotFoundProps) {
  return (
    <PortalFrame title={kindLabel}>
      <div className="border border-[#999] bg-white p-4 shadow-[2px_2px_8px_rgba(0,0,0,0.15)]">
        <h1 className="font-serif text-xl text-black">Não encontrado</h1>
        <p className="mt-2 text-sm text-[#555]">
          Este item não existe ou não está mais disponível na API.
        </p>
        <p className="mt-4 text-sm">
          <Link href="/#search">Voltar à busca</Link>
        </p>
      </div>
    </PortalFrame>
  );
}
