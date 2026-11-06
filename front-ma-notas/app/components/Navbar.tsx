"use client";

import { Input } from "@/components/ui/input";
import { search } from "@/services/search.service";
import { useEffect, useState } from "react";
import { Toggle } from "@/components/ui/toggle";
import { UserIcon } from "lucide-react";
import { Spinner } from "@/components/ui/spinner";
import SearchResultCard from "./SearchResultCard";
import ThemeToggle from "./ThemeToggle";
import Link from "next/link";

export default function Navbar() {
  const [input, setInput] = useState("");
  const [searchResult, setSearchResult] = useState<any>({
    tracks: [],
    albums: [],
    books: [],
    movies: [],
    videos: [],
  });

  const [toggles, setToggles] = useState<string[]>(["youtube"]);

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!input.trim()) {
      setSearchResult({
        tracks: [],
        albums: [],
        books: [],
        movies: [],
        videos: [],
      });
      setLoading(false);
      return;
    }

    setLoading(true);

    const timer = setTimeout(async () => {
      try {
        const data = await search(input, toggles);
        setSearchResult(data);
      } catch (err) {
        console.error("Erro ao buscar dados: ", err);
      } finally {
        setLoading(false);
      }
    }, 400);

    return () => clearTimeout(timer);
  }, [input, toggles]);

  function toggleValue(value: string) {
    setToggles((prev) =>
      prev.includes(value)
        ? prev.filter((item) => item !== value)
        : [...prev, value],
    );
  }

  return (
    <div className="grid grid-cols-3 px-12 py-6">
      <div>
        <h1 className="text-4xl font-extrabold text-primary font-playfair">
          MA - Reviews
        </h1>
      </div>
      <div className="flex flex-col items-center justify-center">
        <Input
          value={input}
          className="bg-[#EAE3D9]"
          placeholder="Pesquise um livro, música, filme..."
          onChange={(e) => setInput(e.target.value)}
        />
        <div className="flex justify-center space-x-2 mt-2">
          <Toggle
            pressed={toggles.includes("youtube")}
            onClick={() => toggleValue("youtube")}
          >
            Youtube
          </Toggle>
          <Toggle
            pressed={toggles.includes("musics")}
            onClick={() => toggleValue("musics")}
          >
            {" "}
            Músicas
          </Toggle>
          <Toggle
            pressed={toggles.includes("books")}
            onClick={() => toggleValue("books")}
          >
            {" "}
            Livros
          </Toggle>
          <Toggle
            pressed={toggles.includes("movies")}
            onClick={() => toggleValue("movies")}
          >
            {" "}
            Filmes e Séries
          </Toggle>
        </div>
        <div className="search-scroll flex flex-col rounded-2xl w-96 mt-2 p-2 bg-[#1E1E1E] max-h-80 overflow-y-auto overflow-x-hidden">
          {loading && (
            <div className="flex items-center gap-4 justify-center">
              <Spinner />
              <p className="text-sm text-gray-500 my-2">Procurando aqui</p>
            </div>
          )}

          {searchResult.books?.length > 0 && (
            <div>
              {searchResult.books.map((item: any, id: number) => (
                <div key={id}>
                  <SearchResultCard
                    categorie="Livros"
                    title={item.volumeInfo?.title}
                    thumbnail={item.volumeInfo.imageLinks?.thumbnail}
                  />
                </div>
              ))}
            </div>
          )}

          {searchResult.tracks?.length > 0 && (
            <div>
              {searchResult.tracks.map((item: any, id: number) => (
                <div key={id}>
                  <SearchResultCard
                    categorie="Músicas"
                    title={item.title}
                    thumbnail={item.album.cover_small}
                    author={item.artist.name}
                  />
                </div>
              ))}
            </div>
          )}

          {searchResult.albums?.length > 0 && (
            <div>
              <h3 className="font-bold">Álbuns</h3>
              {searchResult.albums.map((item: any, id: number) => (
                <div key={id}>
                  <SearchResultCard
                    categorie="Albúms"
                    title={item.title}
                    thumbnail={item.cover_small}
                    author={item.artist.name}
                  />
                </div>
              ))}
            </div>
          )}

          {searchResult.movies?.length > 0 && (
            <div>
              <h3 className="font-bold">Filmes</h3>
              {searchResult.movies.map((item: any, id: number) => (
                <SearchResultCard
                  categorie="Filmes e Séries"
                  title={item.title}
                  thumbnail={item.poster_path}
                />
              ))}
            </div>
          )}

          {searchResult.videos?.length > 0 && (
            <div>
              <h3 className="font-bold">YouTube</h3>
              {searchResult.videos.map((item: any, id: number) => (
                <Link
                  key={item.id.videoId}
                  href={`/youtube/${item.id.videoId}`}
                >
                  <div key={id}>
                    <SearchResultCard
                      categorie="Vídeos"
                      title={item.snippet?.title}
                      thumbnail={item.snippet.thumbnails.default.url}
                    />
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
      <div className="flex items-start justify-end gap-3">
        <ThemeToggle />
        <UserIcon className="text-primary" />
      </div>
    </div>
  );
}
