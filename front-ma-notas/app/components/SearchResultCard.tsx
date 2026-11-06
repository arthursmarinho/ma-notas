import Image from "next/image";

interface SearchResultCardFunctionProps {
  categorie: string;
  title: string;
  thumbnail: string;
  author?: string;
}

export default function SearchResultCard({
  categorie,
  title,
  thumbnail,
  author,
}: SearchResultCardFunctionProps) {
  return (
    <div className="flex justify-between h-auto my-2 pb-2 border-b border-black/10">
      <div className="flex flex-col justify-start">
        <div>
          <p className="text-[14px] text-white font-bold">
            {title.substring(0, 30)}...
          </p>
        </div>
        <div>
          <p className="text-[12px]">{author}</p>
        </div>
      </div>
      <div>
        <Image src={thumbnail} alt={title} height={50} width={50} />
      </div>
    </div>
  );
}
