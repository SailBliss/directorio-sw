"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  LISTINGS,
  type Listing,
} from "./data";
import FiltersSidebar from "./_components/filters-sidebar";
import type { FilterState } from "./_components/filters-sidebar";
import ListingsGrid from "./_components/listings-grid";
import { Button } from "@/components/ui/button";
import { SlidersHorizontal } from "lucide-react";

type SortOption = "recommended" | "new" | "az";

const PAGE_SIZE = 8;
const DEFAULT_FILTERS: FilterState = {
  categories: [],
  type: "all",
  zones: [],
  modalities: [],
  tags: [],
  subcategory: null,
  onlyAliadas: false,
  onlyVerified: false,
  onlyFeatured: false,
};

const filterListings = (
  listings: Listing[],
  filters: FilterState,
  query: string
) => {
  const normalizedQuery = query.trim().toLowerCase();

  return listings.filter((listing) => {
    if (filters.categories.length && !filters.categories.includes(listing.category)) {
      return false;
    }
    if (filters.type !== "all" && listing.type !== filters.type) {
      return false;
    }
    if (filters.zones.length && !filters.zones.includes(listing.zone)) {
      return false;
    }
    if (
      filters.modalities.length &&
      !filters.modalities.some((modality) => listing.modality.includes(modality))
    ) {
      return false;
    }
    if (filters.tags.length && !filters.tags.some((tag) => listing.tags.includes(tag))) {
      return false;
    }
    if (filters.onlyAliadas && !listing.isAliada) {
      return false;
    }
    if (filters.onlyVerified && !listing.isVerified) {
      return false;
    }
    if (filters.onlyFeatured && !listing.isFeatured) {
      return false;
    }
    if (!normalizedQuery) {
      return true;
    }
    const searchable = [
      listing.name,
      listing.description,
      listing.tags.join(" "),
      listing.category,
    ]
      .join(" ")
      .toLowerCase();
    return searchable.includes(normalizedQuery);
  });
};

const sortListings = (listings: Listing[], sort: SortOption) => {
  const sorted = [...listings];
  if (sort === "recommended") {
    return sorted.sort((a, b) => {
      const scoreA =
        Number(a.isFeatured) * 3 + Number(a.isVerified) * 2 + Number(a.isAliada);
      const scoreB =
        Number(b.isFeatured) * 3 + Number(b.isVerified) * 2 + Number(b.isAliada);
      if (scoreA !== scoreB) {
        return scoreB - scoreA;
      }
      if (a.isNew !== b.isNew) {
        return Number(b.isNew) - Number(a.isNew);
      }
      return a.name.localeCompare(b.name);
    });
  }
  if (sort === "new") {
    return sorted.sort((a, b) => {
      if (a.isNew !== b.isNew) {
        return Number(b.isNew) - Number(a.isNew);
      }
      return a.name.localeCompare(b.name);
    });
  }
  return sorted.sort((a, b) => a.name.localeCompare(b.name));
};

export default function DirectoryPageClient() {
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<SortOption>("recommended");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const loadMoreRef = useRef<HTMLDivElement | null>(null);
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get("category");

  useEffect(() => {
    if (isFilterOpen) {
      document.documentElement.dataset.navbarLocked = "true";
      return () => {
        delete document.documentElement.dataset.navbarLocked;
      };
    }
    delete document.documentElement.dataset.navbarLocked;
  }, [isFilterOpen]);
  const loadMoreTriggeredRef = useRef(false);

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      setLoading(false);
      setPage(1);
      loadMoreTriggeredRef.current = false;
    }, 400);
    return () => clearTimeout(timer);
  }, [filters, search, sort]);

  useEffect(() => {
    if (!categoryParam) return;
    setFilters((prev) => ({
      ...prev,
      categories: [categoryParam],
      subcategory: null,
    }));
  }, [categoryParam]);

  const filteredListings = useMemo(
    () => filterListings(LISTINGS, filters, search),
    [filters, search]
  );
  const sortedListings = useMemo(
    () => sortListings(filteredListings, sort),
    [filteredListings, sort]
  );

  const visibleListings = sortedListings.slice(0, page * PAGE_SIZE);
  const hasMore = visibleListings.length < sortedListings.length;

  useEffect(() => {
    const target = loadMoreRef.current;
    if (!target || !hasMore || loading) {
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry?.isIntersecting && !loadMoreTriggeredRef.current) {
          loadMoreTriggeredRef.current = true;
          setPage((prev) => prev + 1);
          return;
        }
        if (!entry?.isIntersecting) {
          loadMoreTriggeredRef.current = false;
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, [hasMore, loading]);

  const handleClearFilters = () => {
    setFilters(DEFAULT_FILTERS);
    setSearch("");
  };

  return (
    <div className="mx-auto w-full max-w-7xl bg-[#f5f5f7] px-4 pb-16 pt-[calc(var(--navbar-height,56px)+4px)] sm:px-6 lg:px-8">
      <div className="mt-4 flex flex-wrap items-start justify-end gap-3">
        <div
          className="fixed left-4 top-[calc(var(--navbar-height,56px)+12px)] z-[80] sm:left-6 lg:left-8"
          style={{ transform: "translateY(var(--navbar-translate, 0px))" }}
        >
          <button
            type="button"
            className={`flex h-10 w-[120px] items-center justify-center gap-2 border-0 text-sm font-semibold text-neutral-700 shadow-none transition-transform duration-320 ${
              isFilterOpen ? "bg-transparent" : "liquid-glass-pill bg-transparent"
            }`}
            style={{ transitionTimingFunction: "cubic-bezier(0.22,1,0.36,1)" }}
            onClick={() => setIsFilterOpen((prev) => !prev)}
          >
            <SlidersHorizontal className="h-4 w-4" />
            Filtrar
          </button>
        </div>
        <div
          className={`fixed z-[70] overflow-y-auto scrollbar-none border-0 bg-[rgba(245,245,247,0.4)] shadow-[0_4px_30px_rgba(0,0,0,0.1)] backdrop-blur-[12.6px] transition-[left,top,width,height,opacity,box-shadow] duration-200 ease-out ${
            isFilterOpen
              ? "left-0 top-0 h-screen w-[320px] rounded-tr-xl rounded-br-xl opacity-100 sm:w-[360px]"
              : "left-4 top-[calc(var(--navbar-height,56px)+12px)] h-10 w-[120px] rounded-full opacity-0 sm:left-6 lg:left-8"
          }`}
          style={isFilterOpen ? undefined : { transform: "translateY(var(--navbar-translate, 0px))" }}
          aria-hidden={!isFilterOpen}
        >
          <FiltersSidebar
            filters={filters}
            onChange={setFilters}
            onClear={handleClearFilters}
            onClose={() => setIsFilterOpen(false)}
          />
        </div>
        <div className="shrink-0 text-sm text-neutral-500">
          {filteredListings.length} resultados
        </div>
      </div>

      {isFilterOpen ? (
        <div
          className="fixed inset-0 z-50 bg-black/15"
          onClick={() => setIsFilterOpen(false)}
          aria-hidden="true"
        />
      ) : null}

      <section className="mt-6 space-y-6">
        {sortedListings.length === 0 && !loading ? (
          <div className="rounded-2xl border border-dashed border-neutral-200 bg-neutral-50 px-6 py-10 text-center">
            <h3 className="text-lg font-semibold text-[#3e403f]">
              No hay resultados con estos filtros
            </h3>
            <p className="mt-2 text-sm text-neutral-500">
              Prueba ajustar los filtros o vuelve a la lista completa.
            </p>
            <Button className="mt-6" onClick={handleClearFilters}>
              Limpiar filtros
            </Button>
          </div>
        ) : (
          <>
            <ListingsGrid listings={visibleListings} loading={loading} />
            {!loading && hasMore ? (
              <div ref={loadMoreRef} className="h-8" />
            ) : null}
          </>
        )}
      </section>

      <div className="mt-10 flex flex-col items-center gap-4 pb-10">
        <p className="text-sm font-semibold text-neutral-700">
          Mostrando {visibleListings.length} de {sortedListings.length}
        </p>
        <div className="h-2 w-full max-w-md overflow-hidden rounded-full bg-neutral-200">
          <div
            className="h-full rounded-full bg-[#f18db1]"
            style={{
              width: `${Math.max(
                6,
                (visibleListings.length / Math.max(sortedListings.length, 1)) * 100
              )}%`,
            }}
          />
        </div>
        <button
          type="button"
          className="h-10 w-44 rounded-md border border-[#f18db1] bg-white text-sm font-semibold text-[#f18db1] shadow-[0_10px_28px_-20px_rgba(241,141,177,0.7)]"
        >
          Cargando
        </button>
      </div>

    </div>
  );
}
