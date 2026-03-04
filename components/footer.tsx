"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Logo from "@/components/ui/Recurso 4.svg";

const footerColumns = [
  {
    title: "SW Mujeres",
    items: [
      { label: "Sobre nosotras", href: "/sobre-nosotras" },
      { label: "Historia", href: "/historia" },
      { label: "Contacto", href: "/contacto" }
    ]
  },
  {
    title: "Directorio",
    items: [
      { label: "Explorar", href: "/directorio" },
      { label: "Categorias", href: "/categorias" },
      { label: "Nuevas", href: "/nuevas" }
    ]
  },
  {
    title: "Recursos",
    items: [
      { label: "Unete", href: "/unete" },
      { label: "Preguntas frecuentes", href: "/faq" },
      { label: "Planes", href: "/planes" }
    ]
  },
  {
    title: "Contacto",
    items: [
      { label: "hola@swmujeres.co", href: "mailto:hola@swmujeres.co" },
      { label: "Medellin, CO", href: "/contacto" },
      { label: "Instagram", href: "https://instagram.com" }
    ]
  }
];

const ctaLinks = [
  { label: "Explorar", href: "/directorio", variant: "light" },
  { label: "Unete", href: "/unete", variant: "pink" }
];

export default function Footer() {
  return (
    <footer
      className="mt-24 overflow-hidden bg-[#252726] text-[#f5f5f7]"
      style={{ borderRadius: "24px 24px 0 0" }}
    >
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="relative px-8 pb-10 pt-12 sm:px-10 lg:px-12">
          <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-start">
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {footerColumns.map((group) => (
                <div key={group.title} className="space-y-4">
                  <p className="text-sm font-semibold uppercase tracking-[0.14em]">
                    {group.title}
                  </p>
                  <ul className="space-y-2 text-sm">
                    {group.items.map((item) => (
                      <li key={item.label}>
                        <Link className="transition hover:text-[#f5f5f7]" href={item.href}>
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-end">
              {ctaLinks.map((cta) => (
                <Link
                  key={cta.label}
                  href={cta.href}
                  className={`flex h-12 w-full items-center justify-between rounded-full px-5 text-sm font-semibold transition sm:w-auto ${
                    cta.variant === "light"
                      ? "border border-white/30 bg-[#f5f5f7] text-[#252726] hover:bg-white"
                      : "border border-[#f18db1]/50 bg-[#f18db1] text-[#252726] hover:bg-[#f18db1]"
                  }`}
                >
                  <span>{cta.label}</span>
                  <span
                    className={`ml-4 flex h-8 w-8 items-center justify-center rounded-full ${
                      cta.variant === "light" ? "bg-[#252726]/10 text-[#252726]" : "bg-white/30 text-[#252726]"
                    }`}
                  >
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-3 text-xs sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
              <span>© {new Date().getFullYear()} SW Mujeres</span>
              <div className="flex items-center gap-4">
                <Link href="/terminos" className="transition hover:text-[#f5f5f7]">
                  Terminos
                </Link>
                <Link href="/privacidad" className="transition hover:text-[#f5f5f7]">
                  Privacidad
                </Link>
              </div>
            </div>
          </div>

          <div className="pointer-events-none mt-12 select-none">
            <div className="text-[clamp(3.8rem,14vw,10rem)] font-semibold leading-[0.78] text-[#f5f5f7]">
              <Image src={Logo} alt="SW Mujeres" className="h-[1em] w-auto" />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

