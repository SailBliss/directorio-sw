"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { SlidersHorizontal, MapPin, Search } from "lucide-react";

type SortOption = "recommended" | "new" | "az";

type DirectoryHeaderProps = {
  search: string;
  onSearchChange: (value: string) => void;
  sort: SortOption;
  onSortChange: (value: SortOption) => void;
  totalResults: number;
  onOpenFilters: () => void;
  location: string;
  onLocationChange: (value: string) => void;
};

export default function DirectoryHeader({
  search,
  onSearchChange,
  sort,
  onSortChange,
  totalResults,
  onOpenFilters,
  location,
  onLocationChange,
}: DirectoryHeaderProps) {
  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#3e403f] text-sm font-semibold text-white">
            SWU
          </div>
          <div className="hidden text-sm text-neutral-500 lg:block">Directorio premium</div>
        </div>

        <div className="flex-1 lg:max-w-2xl" />

        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-2 rounded-full border border-neutral-200 px-3 py-1 text-sm text-neutral-600 lg:flex">
            <MapPin className="h-4 w-4 text-neutral-400" />
            <Select value={location} onValueChange={onLocationChange}>
              <SelectTrigger className="h-8 border-0 bg-transparent px-0 text-sm shadow-none focus:ring-0">
                <SelectValue placeholder="Medell\u00edn" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Medell\u00edn">Medell\u00edn</SelectItem>
                <SelectItem value="Bogot\u00e1">Bogot\u00e1</SelectItem>
                <SelectItem value="Cali">Cali</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Button variant="outline" className="lg:hidden" onClick={onOpenFilters}>
            <SlidersHorizontal className="mr-2 h-4 w-4" />
            Filtrar
          </Button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3 text-sm text-neutral-600">
        <Button variant="outline" size="sm">
          Categor\u00edas
        </Button>
        <div className="flex items-center gap-2">
          <span className="text-xs uppercase tracking-[0.2em] text-neutral-400">
            Sort by
          </span>
          <Select value={sort} onValueChange={(value) => onSortChange(value as SortOption)}>
            <SelectTrigger className="h-8 w-[170px] text-sm">
              <SelectValue placeholder="Recomendadas" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="recommended">Recomendadas</SelectItem>
              <SelectItem value="new">Nuevas</SelectItem>
              <SelectItem value="az">A-Z</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <Separator orientation="vertical" className="hidden h-6 lg:block" />
        <span className="text-sm text-neutral-500">{totalResults} resultados</span>
      </div>
    </div>
  );
}
