"use client";

import { X } from "lucide-react";

export type FilterState = {
  categories: string[];
  subcategory: string | null;
  type: "all" | "brand" | "professional";
  zones: string[];
  modalities: string[];
  tags: string[];
  onlyAliadas: boolean;
  onlyVerified: boolean;
  onlyFeatured: boolean;
};

type FiltersSidebarProps = {
  filters: FilterState;
  onChange: (filters: FilterState) => void;
  onClear?: () => void;
  onClose?: () => void;
};

const CATEGORY_LIST = [
  "Belleza",
  "Moda",
  "Bienestar",
  "Hogar",
  "Gastronomia",
  "Servicios",
  "Educacion",
  "Mascotas",
  "Regalos",
  "Turismo",
];

export default function FiltersSidebar({ filters, onChange, onClear, onClose }: FiltersSidebarProps) {
  const hasActiveFilters =
    filters.categories.length > 0 ||
    filters.subcategory !== null ||
    filters.type !== "all" ||
    filters.zones.length > 0 ||
    filters.modalities.length > 0 ||
    filters.tags.length > 0 ||
    filters.onlyAliadas ||
    filters.onlyVerified ||
    filters.onlyFeatured;

  const handleCategorySelect = (category: string) => {
    const isActive = filters.categories.includes(category);
    onChange({
      ...filters,
      categories: isActive
        ? filters.categories.filter((item) => item !== category)
        : [...filters.categories, category],
      subcategory: null,
    });
  };

  return (
    <div className="space-y-6 px-10 pb-8 pt-16">
      <div className="flex items-center justify-end">
        <button
          type="button"
          className="mt-1.5 flex h-8 w-8 items-center justify-center rounded-full text-neutral-500 transition hover:text-[#f18db1]"
          onClick={onClose}
          aria-label="Cerrar filtros"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
      <section className="space-y-2">
        <div className="px-1 pt-1 text-[13px] font-semibold text-neutral-800">
          Categorias
        </div>
        <div className="grid grid-cols-2 gap-x-4 gap-y-1">
          {CATEGORY_LIST.map((category) => {
            const isActive = filters.categories.includes(category);
            return (
              <button
                key={category}
                type="button"
                className={`flex w-full items-center px-1 py-2 text-left text-[13px] transition ${
                  isActive ? "glow-pink text-[#f18db1]" : "text-neutral-700 hover:glow-pink hover:text-[#f18db1]"
                }`}
                onClick={() => handleCategorySelect(category)}
              >
                {category}
              </button>
            );
          })}
        </div>
      </section>
      {hasActiveFilters ? (
        <button
          type="button"
          className="px-1 text-xs font-medium text-neutral-500 transition hover:text-[#f18db1]"
          onClick={onClear}
        >
          Limpiar filtros
        </button>
      ) : null}
    </div>
  );
}
