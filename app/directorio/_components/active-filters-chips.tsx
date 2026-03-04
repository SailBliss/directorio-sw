"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";
import type { FilterState } from "./filters-sidebar";

type ActiveFiltersChipsProps = {
  filters: FilterState;
  search: string;
  onClearAll: () => void;
  onRemoveFilter: (filters: FilterState) => void;
  onSearchClear: () => void;
};

export default function ActiveFiltersChips({
  filters,
  search,
  onClearAll,
  onRemoveFilter,
  onSearchClear,
}: ActiveFiltersChipsProps) {
  const chips: { label: string; onRemove: () => void }[] = [];

  filters.categories.forEach((category) => {
    chips.push({
      label: category,
      onRemove: () =>
        onRemoveFilter({
          ...filters,
          categories: filters.categories.filter((item) => item !== category),
          subcategory: null,
        }),
    });
  });

  if (filters.subcategory) {
    chips.push({
      label: filters.subcategory,
      onRemove: () =>
        onRemoveFilter({
          ...filters,
          subcategory: null,
        }),
    });
  }

  if (filters.type !== "all") {
    chips.push({
      label: filters.type === "brand" ? "Marca" : "Profesional",
      onRemove: () =>
        onRemoveFilter({
          ...filters,
          type: "all",
        }),
    });
  }

  filters.zones.forEach((zone) => {
    chips.push({
      label: zone,
      onRemove: () =>
        onRemoveFilter({
          ...filters,
          zones: filters.zones.filter((item) => item !== zone),
        }),
    });
  });

  filters.modalities.forEach((modality) => {
    chips.push({
      label: modality,
      onRemove: () =>
        onRemoveFilter({
          ...filters,
          modalities: filters.modalities.filter((item) => item !== modality),
        }),
    });
  });

  filters.tags.forEach((tag) => {
    chips.push({
      label: tag,
      onRemove: () =>
        onRemoveFilter({
          ...filters,
          tags: filters.tags.filter((item) => item !== tag),
        }),
    });
  });

  if (filters.onlyAliadas) {
    chips.push({
      label: "Solo Aliadas",
      onRemove: () =>
        onRemoveFilter({
          ...filters,
          onlyAliadas: false,
        }),
    });
  }

  if (filters.onlyVerified) {
    chips.push({
      label: "Verificadas",
      onRemove: () =>
        onRemoveFilter({
          ...filters,
          onlyVerified: false,
        }),
    });
  }

  if (filters.onlyFeatured) {
    chips.push({
      label: "Destacadas",
      onRemove: () =>
        onRemoveFilter({
          ...filters,
          onlyFeatured: false,
        }),
    });
  }

  if (search.trim()) {
    chips.push({
      label: `B\u00fasqueda: ${search.trim()}`,
      onRemove: onSearchClear,
    });
  }

  if (chips.length === 0) {
    return null;
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      {chips.map((chip) => (
        <Badge
          key={chip.label}
          variant="secondary"
          className="flex items-center gap-2 rounded-full bg-[#f18db1]/15 px-3 py-1 text-xs font-medium text-[#f18db1]"
        >
          {chip.label}
          <button
            type="button"
            className="rounded-full bg-white/70 p-0.5 text-[#f18db1] hover:text-[#f18db1]"
            onClick={chip.onRemove}
            aria-label={`Eliminar filtro ${chip.label}`}
          >
            <X className="h-3 w-3" />
          </button>
        </Badge>
      ))}
      <Button
        variant="link"
        className="h-6 px-2 text-xs text-neutral-500 transition hover:text-[#f18db1] hover:glow-pink"
        onClick={onClearAll}
      >
        Clear all filters
      </Button>
    </div>
  );
}
