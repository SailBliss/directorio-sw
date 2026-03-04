"use client";

import Link from "next/link";
import { useMemo, useRef } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Globe, Instagram, MessageCircle } from "lucide-react";
import type { Business } from "./page";

type Props = {
  business: Business;
};

export default function BusinessProfile({ business }: Props) {
  const carouselRef = useRef<HTMLDivElement | null>(null);

  const primaryCta = useMemo(() => {
    if (business.enlaces.sitio) {
      return { label: "Visitar sitio", href: business.enlaces.sitio };
    }
    if (business.enlaces.instagram) {
      return { label: "Ver Instagram", href: business.enlaces.instagram };
    }
    return null;
  }, [business.enlaces.instagram, business.enlaces.sitio]);

  const scrollCarousel = (direction: "left" | "right") => {
    if (!carouselRef.current) return;
    const amount = carouselRef.current.clientWidth * 0.8;
    carouselRef.current.scrollBy({ left: direction === "left" ? -amount : amount, behavior: "smooth" });
  };

  return (
    <main className="min-h-screen bg-white">
      <div className="mx-auto w-full max-w-6xl px-6 pb-20 pt-24">
        <Link
          href="/directorio"
          className="inline-flex items-center gap-2 rounded-full border border-[rgba(62,64,63,0.1)] px-3 py-1 text-xs font-semibold text-neutral-600 transition hover:border-[rgba(62,64,63,0.2)] hover:text-[#3e403f]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Volver al directorio
        </Link>

        <div className="mt-6 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <h1 className="text-3xl font-semibold tracking-tight text-[#3e403f] sm:text-4xl md:text-5xl">
              {business.nombre}
            </h1>
            <p className="mt-3 text-base text-neutral-600 sm:text-lg">{business.descripcionCorta}</p>
          </div>

          {primaryCta ? (
            <Link
              href={primaryCta.href}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#f18db1] px-6 py-2.5 text-sm font-semibold text-white shadow-[0_12px_30px_-18px_rgba(241,141,177,0.7)] transition hover:-translate-y-0.5 hover:shadow-[0_16px_36px_-20px_rgba(241,141,177,0.9)]"
            >
              {primaryCta.label}
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          ) : null}
        </div>

        <section className="mt-10">
          <div className="relative">
            <div
              ref={carouselRef}
              className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-2 scrollbar-none"
            >
              {business.imagenes.map((image, index) => (
                <div
                  key={`${image.src}-${index}`}
                  className="snap-start overflow-hidden rounded-3xl border border-[rgba(62,64,63,0.05)] bg-neutral-50 shadow-[0_20px_60px_-40px_rgba(0,0,0,0.35)]"
                >
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="h-[240px] w-[360px] object-cover sm:h-[260px] sm:w-[420px] lg:h-[280px] lg:w-[460px]"
                    loading={index < 2 ? "eager" : "lazy"}
                  />
                </div>
              ))}
            </div>

            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center">
              <button
                type="button"
                aria-label="Mover galeria a la izquierda"
                onClick={() => scrollCarousel("left")}
                className="pointer-events-auto ml-2 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[rgba(62,64,63,0.1)] bg-white/80 text-neutral-700 shadow-md transition hover:bg-white"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center">
              <button
                type="button"
                aria-label="Mover galeria a la derecha"
                onClick={() => scrollCarousel("right")}
                className="pointer-events-auto mr-2 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[rgba(62,64,63,0.1)] bg-white/80 text-neutral-700 shadow-md transition hover:bg-white"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </section>

        <section className="mt-12 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-[rgba(62,64,63,0.05)] bg-white px-7 py-8 shadow-[0_24px_60px_-50px_rgba(0,0,0,0.3)]">
              <h2 className="text-xl font-semibold text-[#3e403f]">Sobre</h2>
              <div className="mt-4 space-y-4 text-sm leading-6 text-neutral-600 sm:text-base">
                {business.descripcionLarga.map((paragraph, index) => (
                  <p key={`${business.slug}-p-${index}`}>{paragraph}</p>
                ))}
              </div>

              {business.notas?.length ? (
                <>
                  <div className="my-6 h-px w-full bg-[rgba(62,64,63,0.05)]" />
                  <h3 className="text-base font-semibold text-[#3e403f]">Lo que ofrece</h3>
                  <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-neutral-600 sm:text-base">
                    {business.notas.map((note) => (
                      <li key={note}>{note}</li>
                    ))}
                  </ul>
                </>
              ) : null}
            </div>
          </div>

          <aside className="lg:col-span-5">
            <div className="sticky top-24 rounded-3xl border border-[rgba(62,64,63,0.1)] bg-white px-6 py-7 shadow-[0_24px_60px_-50px_rgba(0,0,0,0.35)]">
              {business.badges?.length ? (
                <div className="flex flex-wrap gap-2">
                  {business.badges.map((badge) => (
                    <span
                      key={badge}
                      className="rounded-full border border-[#f18db1] bg-[#f18db1] px-3 py-1 text-xs font-semibold text-[#f18db1]"
                    >
                      {badge}
                    </span>
                  ))}
                </div>
              ) : null}

              <div className="mt-6 space-y-5 text-sm text-neutral-700">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500">Categorias</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {business.categorias.map((categoria) => (
                      <span
                        key={categoria}
                        className="rounded-full border border-[rgba(62,64,63,0.1)] bg-white px-3 py-1 text-xs font-semibold text-neutral-700"
                      >
                        {categoria}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500">Donde encontrar</p>
                  <div className="mt-2 space-y-2">
                    {business.enlaces.sitio ? (
                      <Link
                        href={business.enlaces.sitio}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-2 text-sm text-neutral-700 transition hover:text-[#3e403f]"
                      >
                        <Globe className="h-4 w-4 text-[#f18db1]" aria-hidden="true" />
                        Sitio web
                      </Link>
                    ) : (
                      <p className="text-xs text-neutral-500">Sitio web: placeholder</p>
                    )}
                    {business.enlaces.instagram ? (
                      <Link
                        href={business.enlaces.instagram}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-2 text-sm text-neutral-700 transition hover:text-[#3e403f]"
                      >
                        <Instagram className="h-4 w-4 text-[#f18db1]" aria-hidden="true" />
                        Instagram
                      </Link>
                    ) : (
                      <p className="text-xs text-neutral-500">Instagram: placeholder</p>
                    )}
                    {business.enlaces.whatsapp ? (
                      <Link
                        href={business.enlaces.whatsapp}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-2 text-sm text-neutral-700 transition hover:text-[#3e403f]"
                      >
                        <MessageCircle className="h-4 w-4 text-[#f18db1]" aria-hidden="true" />
                        WhatsApp
                      </Link>
                    ) : (
                      <p className="text-xs text-neutral-500">WhatsApp: placeholder</p>
                    )}
                  </div>
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500">Contacto</p>
                  <div className="mt-2 space-y-1 text-sm text-neutral-700">
                    <p>{business.contacto?.telefono ?? "Telefono: placeholder"}</p>
                    <p>{business.contacto?.email ?? "Email: placeholder"}</p>
                    {business.ubicacion ? <p>{business.ubicacion}</p> : <p>Ubicacion: placeholder</p>}
                  </div>
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500">Seguir en</p>
                  <div className="mt-2 flex gap-3">
                    {business.enlaces.instagram ? (
                      <Link
                        href={business.enlaces.instagram}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-[rgba(62,64,63,0.1)] px-3 py-1 text-xs font-semibold text-neutral-700 transition hover:border-[rgba(62,64,63,0.2)] hover:text-[#3e403f]"
                      >
                        <Instagram className="h-4 w-4 text-[#f18db1]" aria-hidden="true" />
                        Instagram
                      </Link>
                    ) : null}
                    {business.enlaces.sitio ? (
                      <Link
                        href={business.enlaces.sitio}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-[rgba(62,64,63,0.1)] px-3 py-1 text-xs font-semibold text-neutral-700 transition hover:border-[rgba(62,64,63,0.2)] hover:text-[#3e403f]"
                      >
                        <Globe className="h-4 w-4 text-[#f18db1]" aria-hidden="true" />
                        Web
                      </Link>
                    ) : null}
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </section>
      </div>
    </main>
  );
}
