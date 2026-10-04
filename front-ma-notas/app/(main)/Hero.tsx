import Link from "next/link";

export default function Hero() {
  return (
    <div className="flex flex-col justify-center items-center h-screen">
      <div>
        <h1>COUNTER STRIKE DAILY</h1>
        <p>Desafios diários de CS!</p>
      </div>
      <div>
        <Link href="/cabelo">
          <button className="px-4 py-2 rounded-2xl bg-white text-black">
            Descobrir pelo cabelo!
          </button>
        </Link>
      </div>
    </div>
  );
}
