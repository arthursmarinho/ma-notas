import Link from "next/link";
import PortalFrame from "@/app/components/PortalFrame";

export default function NotFound() {
  return (
    <PortalFrame title="MA-REVIEWS">
      <div className="border border-[#999] bg-white p-4 shadow-[2px_2px_8px_rgba(0,0,0,0.15)]">
        <h1 className="font-serif text-xl text-black">Página não encontrada</h1>
        <p className="mt-2 text-sm text-[#555]">
          O endereço que você pediu não existe neste portal.
        </p>
        <p className="mt-4 text-sm">
          <Link href="/">Voltar ao início</Link>
        </p>
      </div>
    </PortalFrame>
  );
}
