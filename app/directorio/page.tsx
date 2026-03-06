 "use client";

import { useEffect, useMemo, useState } from "react";
import SearchBar from "@/components/mvp/search-bar";
import ResultCard from "@/components/mvp/result-card";
import type { DirectoryItem } from "@/lib/mvp-storage";

type DirectoryResponse = {
  ok: boolean;
  count: number;
  data: DirectoryItem[];
};

export default function DirectorioPage() {
  const [q, setQ] = useState("");
  const [category, setCategory] = useState("");
  const [items, setItems] = useState<DirectoryItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();
    const params = new URLSearchParams();
    if (q.trim()) params.set("q", q.trim());
    if (category.trim()) params.set("category", category.trim());

    const run = async () => {
      setLoading(true);
      try {
        const response = await fetch(`/api/directory?${params.toString()}`, {
          signal: controller.signal,
        });
        const payload = (await response.json()) as DirectoryResponse;
        setItems(payload.data ?? []);
      } catch {
        setItems([]);
      } finally {
        setLoading(false);
      }
    };

    run();
    return () => controller.abort();
  }, [q, category]);

  const categories = useMemo(
    () => Array.from(new Set(items.map((item) => item.category))).sort(),
    [items]
  );

  return (
    <main className="min-h-screen bg-[#f5f5f7] px-4 pb-16 pt-[calc(var(--navbar-height,56px)+24px)] sm:px-6">
      <div className="mx-auto w-full max-w-4xl">
        <h1 className="text-2xl font-semibold text-neutral-800">Directorio MVP</h1>
        <p className="mt-2 text-sm text-neutral-600">
          Busca emprendimientos, abre un detalle y registra un evento de interes.
        </p>

        <div className="mt-6">
          <SearchBar
            q={q}
            category={category}
            onQChange={setQ}
            onCategoryChange={setCategory}
            categories={categories}
          />
        </div>

        <section className="mt-6 grid gap-4 md:grid-cols-2">
          {loading ? <p className="text-sm text-neutral-500">Cargando...</p> : null}
          {!loading && items.length === 0 ? (
            <p className="text-sm text-neutral-500">No hay resultados con esos filtros.</p>
          ) : null}
          {!loading ? items.map((item) => <ResultCard key={item.id} item={item} />) : null}
        </section>
      </div>
    </main>
  );
}
