"use client";

import { Input } from "@/components/ui/input";
import { search } from "@/services/search.service";
import { useState } from "react";
import { SearchInterface } from "../interfaces/search.interface";

export default function Navbar() {
  const [input, setInput] = useState("");
  const [searchResult, setSearchResult] = useState<any>([]);
  const [loading, setLoading] = useState(false);

  async function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);

    try {
      const data = await search(input);
      setSearchResult(data.items || []);
    } catch (err) {
      console.log("Tipo da string: ", typeof input);
      console.error("Erro ao buscar livros: ", err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <div>
        <Input
          value={input}
          placeholder="Pesquise um livro, música, filme..."
          onChange={(e) => setInput(e.target.value)}
        />
        <button onClick={handleSearch}>Pesquisar</button>
      </div>
      <div>
        {searchResult.map((item: any, id: any) => (
          <div key={id}>
            <h1>{item.kind}</h1>
          </div>
        ))}
      </div>
    </div>
  );
}
