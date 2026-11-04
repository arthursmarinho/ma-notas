"use client";

import { Input } from "@/components/ui/input";
import { search } from "@/services/search.service";
import { useEffect, useState } from "react";
import { Toggle } from "@/components/ui/toggle";

export default function Navbar() {
  const [input, setInput] = useState("");
  const [disableToggle, setDisableToggle] = useState(false);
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
    <div className="p-4 max-w-xl mx-auto">
      <div>
        <Input
          value={input}
          placeholder="Pesquise um livro, música, filme..."
          onChange={(e) => setInput(e.target.value)}
        />
        <div>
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
      </div>

      {loading && <p className="text-sm text-gray-500 my-2">Buscando...</p>}

      <div className="mt-4 space-y-4">
        {searchResult.books?.length > 0 && (
          <div>
            <h3 className="font-bold">Livros</h3>
            {searchResult.books.map((item: any, id: number) => (
              <div key={id} className="p-2 border-b">
                <p>{item.volumeInfo?.title}</p>
                <img src={item.volumeInfo.imageLinks.smallThumbnail} />
              </div>
            ))}
          </div>
        )}

        {searchResult.tracks?.length > 0 && (
          <div>
            <h3 className="font-bold">Músicas</h3>
            {searchResult.tracks.map((item: any, id: number) => (
              <div key={id} className="p-2 border-b">
                <p>{item.title}</p>
                <img src={item.album.cover_small} />
              </div>
            ))}
          </div>
        )}

        {searchResult.albums?.length > 0 && (
          <div>
            <h3 className="font-bold">Álbuns</h3>
            {searchResult.albums.map((item: any, id: number) => (
              <div key={id} className="p-2 border-b">
                <p>{item.title}</p>
                <img src={item.cover_small} />
              </div>
            ))}
          </div>
        )}

        {searchResult.movies?.length > 0 && (
          <div>
            <h3 className="font-bold">Filmes</h3>
            {searchResult.movies.map((item: any, id: number) => (
              <div key={id} className="p-2 border-b">
                <p>{item.title}</p>
                <img src={item.poster_path} />
              </div>
            ))}
          </div>
        )}

        {searchResult.videos?.length > 0 && (
          <div>
            <h3 className="font-bold">YouTube</h3>
            {searchResult.videos.map((item: any, id: number) => (
              <div key={id} className="p-2 border-b">
                <p>{item.snippet?.title}</p>
                <img src={item.snippet.thumbnails.default.url} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
