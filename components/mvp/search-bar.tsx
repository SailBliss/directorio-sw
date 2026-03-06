"use client";

type SearchBarProps = {
  q: string;
  category: string;
  onQChange: (value: string) => void;
  onCategoryChange: (value: string) => void;
  categories: string[];
};

export default function SearchBar({
  q,
  category,
  onQChange,
  onCategoryChange,
  categories,
}: SearchBarProps) {
  return (
    <div className="grid gap-3 rounded-xl border border-neutral-200 bg-white p-4 md:grid-cols-3">
      <input
        value={q}
        onChange={(event) => onQChange(event.target.value)}
        placeholder="Buscar por nombre o categoria"
        className="rounded-md border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-[#f18db1]"
      />
      <select
        value={category}
        onChange={(event) => onCategoryChange(event.target.value)}
        className="rounded-md border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-[#f18db1]"
      >
        <option value="">Todas las categorias</option>
        {categories.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      <p className="self-center text-xs text-neutral-500">
        Flujo MVP: entrada - API - resultado - evento.
      </p>
    </div>
  );
}
