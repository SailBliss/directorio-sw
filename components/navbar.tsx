"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import LogoPlaceholder from "@/components/logo-placeholder";

export default function Navbar() {
  const pathname = usePathname() ?? "/";
  const inDirectory = pathname.startsWith("/directorio");

  return (
    <header className="sticky top-0 z-50 border-b border-neutral-200 bg-white">
      <div className="mx-auto flex h-14 w-full max-w-5xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2">
          <LogoPlaceholder />
        </Link>
        <nav>
          <Link
            href={inDirectory ? "/" : "/directorio"}
            className="text-sm font-semibold text-neutral-700 hover:text-neutral-900"
          >
            {inDirectory ? "Inicio" : "Directorio"}
          </Link>
        </nav>
      </div>
    </header>
  );
}
