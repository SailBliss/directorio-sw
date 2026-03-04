"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  Search,
  ShoppingBag,
  Dumbbell,
  Hotel,
  Sparkles,
  ArrowLeft,
  ArrowRight,
  Home as HomeIcon,
  Heart,
  PawPrint,
  Gift,
  UtensilsCrossed,
  GraduationCap,
  Briefcase,
  Shirt,
  Plane,
  Plus,
} from "lucide-react";
import Link from "next/link";
import ListingsGrid from "@/app/directorio/_components/listings-grid";
import { LISTINGS } from "@/app/directorio/data";
import { Button } from "@/components/ui/button";

const BRAND_PLACEHOLDERS = ["Marca 1", "Marca 2", "Marca 3", "Marca 4", "Marca 5", "Marca 6"];

const HERO_PHRASES = [
  "Encuentra algo en lo que\npuedas [[confiar]]",
  "Tu guía para comprar\ncon [[intención]]",
  "Encuentra calidad\n[[sin perder tiempo]]",
  "Un lugar para descubrir\ny [[apoyar]]",
  "Marcas que se\nsienten [[cercanas]]",
];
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

const ICON_POOL = [
  Sparkles,
  Shirt,
  Heart,
  HomeIcon,
  UtensilsCrossed,
  Briefcase,
  GraduationCap,
  PawPrint,
  Gift,
  Plane,
];

export default function Home() {
  const [categoryIndex, setCategoryIndex] = useState(0);
  const [heroIndex, setHeroIndex] = useState(0);
  const visibleCount = 4;
  const totalPages = Math.ceil(CATEGORY_LIST.length / visibleCount);

  useEffect(() => {
    setHeroIndex(Math.floor(Math.random() * HERO_PHRASES.length));
  }, []);

  const visibleCategories = useMemo(() => {
    const start = categoryIndex * visibleCount;
    return CATEGORY_LIST.slice(start, start + visibleCount);
  }, [categoryIndex]);

  const isLastPage = categoryIndex === totalPages - 1;
  const placeholdersNeeded = isLastPage
    ? Math.max(0, visibleCount - visibleCategories.length)
    : 0;
  const hasDirectoryCard = placeholdersNeeded > 0;

  const handlePrev = () => {
    setCategoryIndex((prev) => (prev - 1 + totalPages) % totalPages);
  };

  const handleNext = () => {
    setCategoryIndex((prev) => (prev + 1) % totalPages);
  };

  return (
    <main className="min-h-screen">
      <section
        id="hero"
        className="relative min-h-[100svh] overflow-hidden pt-[var(--navbar-height,56px)]"
      >
        <div className="flex min-h-[calc(100svh-var(--navbar-height,56px))] items-center translate-y-[calc(var(--navbar-height,56px)*-0.5)]">
          <div className="relative mx-auto flex w-full max-w-[1200px] flex-col items-center px-6 text-center">
          <h1 className="mt-9 mx-[100px] text-3xl sm:text-4xl md:text-6xl font-semibold tracking-tight text-[color:var(--sw-hero-text)] leading-tight">
            {(() => {
              const phrase = HERO_PHRASES[heroIndex] ?? HERO_PHRASES[0];
              const match = phrase.match(/\[\[(.+?)\]\]/);
              const nodes: Array<string | React.ReactNode> = [];
              if (match) {
                const [token, word] = match;
                const parts = phrase.split(token);
                nodes.push(parts[0]);
                nodes.push(
                  <span key="glow" className="text-[#f18db1] glow-pink">
                    {word}
                  </span>
                );
                nodes.push(parts[1]);
              } else {
                nodes.push(phrase);
              }

              const withBreaks: Array<string | React.ReactNode> = [];
              nodes.forEach((node, idx) => {
                if (typeof node === "string") {
                  const lines = node.split("\n");
                  lines.forEach((line, lineIdx) => {
                    withBreaks.push(line);
                    if (lineIdx < lines.length - 1) {
                      withBreaks.push(<br key={`br-${idx}-${lineIdx}`} />);
                    }
                  });
                } else {
                  withBreaks.push(node);
                }
              });
              return withBreaks;
            })()}
          </h1>
          <div className="mt-3" />
          <div className="mt-3 w-full max-w-[680px]">
            <form className="glass-searchbar flex items-center gap-3 px-5 py-3" data-hero-search>
              <Search className="h-5 w-5 text-[color:var(--sw-search-icon)]" aria-hidden="true" />
              <input
                type="search"
                placeholder="Busca por categoria o palabra clave..."
                className="peer flex-1 bg-transparent text-sm sm:text-base text-[color:var(--sw-search-text)] placeholder:text-[color:var(--sw-search-placeholder)] focus:outline-none [&::-webkit-search-cancel-button]:appearance-none"
              />
              <button
                type="reset"
                aria-label="Limpiar búsqueda"
                className="flex h-6 w-6 items-center justify-center rounded-full text-[#f18db1] transition-opacity peer-placeholder-shown:opacity-0 peer-placeholder-shown:pointer-events-none"
              >
                ×
              </button>
              <Button className="rounded-full bg-[#f18db1] text-white hover:bg-[#f18db1] px-5 sm:px-7 py-2 text-sm sm:text-base shadow-[0_12px_30px_-18px_rgba(18,6,11,0.45)]">
                Explorar
              </Button>
            </form>
          </div>
          </div>
        </div>
      </section>

      <section className="px-6 pb-16 pt-6">
        <div className="mx-auto w-full max-w-[1200px]">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.4em] text-[#f18db1]">
              Categorias populares
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-[#2f3130] sm:text-3xl">
              Explora por categoria
            </h2>
          </div>
          <div className="relative mt-8 px-10">
            <button
              type="button"
              aria-label="Categorias anteriores"
              onClick={handlePrev}
              className="absolute -left-4 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/80 text-neutral-600 shadow-[0_12px_30px_-20px_rgba(18,6,11,0.35)] transition hover:text-[#f18db1]"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Categorias siguientes"
              onClick={handleNext}
              className="absolute -right-4 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/80 text-neutral-600 shadow-[0_12px_30px_-20px_rgba(18,6,11,0.35)] transition hover:text-[#f18db1]"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
            <div
              className={`grid grid-cols-2 gap-3 rounded-[32px] bg-white/80 p-3 shadow-[0_20px_60px_-40px_rgba(18,6,11,0.35)] backdrop-blur sm:grid-cols-4 ${
                visibleCategories.length < visibleCount ? "sm:flex sm:flex-wrap sm:justify-center" : ""
              }`}
            >
              {visibleCategories.map((label, index) => {
                const Icon = ICON_POOL[(categoryIndex * visibleCount + index) % ICON_POOL.length];
              return (
                <Link
                  key={label}
                  href={`/directorio?category=${encodeURIComponent(label)}`}
                  className="group flex flex-col items-center justify-center rounded-[26px] bg-white px-3 py-6 text-center text-neutral-700 transition hover:bg-[#f18db1] hover:text-white hover:shadow-[0_18px_36px_-24px_rgba(241,141,177,0.8)] sm:w-[240px]"
                >
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-full border border-neutral-200 bg-neutral-50 transition group-hover:border-white/40 group-hover:bg-white/10"
                  >
                    <Icon className="h-6 w-6 text-neutral-500 transition group-hover:text-white" />
                  </div>
                  <p className="mt-3 text-sm font-semibold">{label}</p>
                  <p className="text-xs text-neutral-400 transition group-hover:text-white/80">
                    Ver categoria
                  </p>
                </Link>
              );
            })}
              {hasDirectoryCard ? (
                <Link
                  href="/directorio"
                  className="group flex flex-col items-center justify-center rounded-[26px] border border-dashed border-neutral-200 bg-white px-3 py-6 text-center text-neutral-500 transition hover:border-[#f18db1] hover:text-[#f18db1] hover:shadow-[0_18px_36px_-24px_rgba(241,141,177,0.35)] sm:w-[240px]"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-neutral-200 bg-neutral-50 transition group-hover:border-[#f18db1] group-hover:bg-white">
                    <Plus className="h-6 w-6 text-neutral-500 transition group-hover:text-[#f18db1]" />
                  </div>
                  <p className="mt-3 text-sm font-semibold">Ir al directorio</p>
                  <p className="text-xs text-neutral-400 transition group-hover:text-[#f18db1]">
                    Ver todas
                  </p>
                </Link>
              ) : null}
            </div>
          </div>
          <div className="mt-5 flex justify-center gap-2">
            {Array.from({ length: totalPages }).map((_, index) => (
              <span
                key={`page-${index}`}
                className={`h-2 w-2 rounded-full ${
                  index === categoryIndex ? "bg-[#f18db1]" : "bg-neutral-300"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 pb-12 pt-6">
        <div className="mx-auto w-full max-w-[1200px]">
          <ListingsGrid listings={LISTINGS.slice(0, 20)} loading={false} />
          <div className="mt-8 flex justify-center">
            <Link
              href="/directorio"
              className="rounded-full bg-[#f18db1] px-6 py-2 text-sm font-semibold text-white shadow-[0_12px_30px_-18px_rgba(18,6,11,0.45)] transition hover:bg-[#f18db1]"
            >
              Ver mas
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}
