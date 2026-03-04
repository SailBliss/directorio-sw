"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Search } from "lucide-react";
import LogoPlaceholder from "@/components/logo-placeholder";

export default function Navbar() {
  const [hidden, setHidden] = useState(false);
  const [isNavbarLocked, setIsNavbarLocked] = useState(false);
  const [autoOpenSearch, setAutoOpenSearch] = useState(false);
  const lastScrollY = useRef(0);
  const headerRef = useRef<HTMLElement | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const [navHeight, setNavHeight] = useState(0);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const autoOpenTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pathname = usePathname();
  const normalizedPath = pathname?.replace(/\/+$/, "") || "/";
  const isDirectorio = normalizedPath.startsWith("/directorio");
  const [heroSearchVisible, setHeroSearchVisible] = useState(false);

  useEffect(() => {
    const node = headerRef.current;
    if (!node) return;
    const updateHeight = () => setNavHeight(node.getBoundingClientRect().height);
    updateHeight();

    const observer = new ResizeObserver(() => updateHeight());
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const height = navHeight || 56;
    document.documentElement.style.setProperty("--navbar-height", `${height}px`);
    return () => {
      document.documentElement.style.removeProperty("--navbar-height");
    };
  }, [navHeight]);

  useEffect(() => {
    const height = navHeight || 56;
    const offset = hidden ? -height : 0;
    document.documentElement.style.setProperty("--navbar-translate", `${offset}px`);
    return () => {
      document.documentElement.style.removeProperty("--navbar-translate");
    };
  }, [hidden, navHeight]);

  useEffect(() => {
    let ticking = false;
    const delta = 6;

    const update = () => {
      if (document.documentElement.dataset.navbarLocked === "true") {
        ticking = false;
        return;
      }
      if (isSearchFocused) {
        setHidden(false);
        lastScrollY.current = window.scrollY || document.documentElement.scrollTop || 0;
        ticking = false;
        return;
      }
      const currentY = window.scrollY || document.documentElement.scrollTop || 0;
      const diff = currentY - lastScrollY.current;

      if (currentY < 8) {
        setHidden(false);
      } else if (diff > delta && currentY > 80) {
        setHidden(true);
      } else if (diff < -delta) {
        setHidden(false);
      }

      lastScrollY.current = currentY;
      ticking = false;
    };

    const handleScroll = () => {
      if (document.documentElement.dataset.navbarLocked === "true") {
        return;
      }
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    };

    lastScrollY.current = window.scrollY || document.documentElement.scrollTop || 0;
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [isSearchFocused]);

  useEffect(() => {
    const root = document.documentElement;
    const updateLockState = () => {
      setIsNavbarLocked(root.dataset.navbarLocked === "true");
    };
    updateLockState();
    const observer = new MutationObserver(updateLockState);
    observer.observe(root, { attributes: true, attributeFilter: ["data-navbar-locked"] });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isNavbarLocked) {
      setHidden(false);
    }
  }, [isNavbarLocked]);

  useEffect(() => {
    if (hidden) return;
    setAutoOpenSearch(true);
    if (autoOpenTimerRef.current) {
      clearTimeout(autoOpenTimerRef.current);
    }
    autoOpenTimerRef.current = setTimeout(() => {
      setAutoOpenSearch(false);
    }, 2000);
    return () => {
      if (autoOpenTimerRef.current) {
        clearTimeout(autoOpenTimerRef.current);
      }
    };
  }, [hidden]);

  useEffect(() => {
    const root = document.documentElement;
    const heroSearch = document.querySelector("[data-hero-search]");

    if (!heroSearch) {
      setHeroSearchVisible(false);
      root.removeAttribute("data-hero-search-visible");
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        const isVisible = entry.isIntersecting && entry.intersectionRatio >= 0.4;
        setHeroSearchVisible(isVisible);
        root.dataset.heroSearchVisible = isVisible ? "true" : "false";
      },
      { threshold: [0, 0.4, 1] }
    );

    observer.observe(heroSearch);
    return () => {
      observer.disconnect();
      root.removeAttribute("data-hero-search-visible");
    };
  }, [normalizedPath]);

  return (
    <header
      ref={headerRef}
      className="fixed top-0 z-50 w-full transition-transform duration-300"
      style={{ transform: hidden || isNavbarLocked ? "translateY(-100%)" : "translateY(0)" }}
    >
      <div className="w-full">
        <div className="relative flex h-14 items-center justify-between gap-4 border-x border-b border-[rgba(245,245,247,0.83)] bg-[rgba(245,245,247,0.4)] px-6 shadow-[0_4px_30px_rgba(0,0,0,0.1)] backdrop-blur-[12.6px]">
          <Link href="/" className="flex items-center gap-3">
            <LogoPlaceholder />
          </Link>

          <div className="flex items-center gap-3">
            <div className={`nav-search-expand-left ${autoOpenSearch ? "nav-search-auto-open" : ""} ${heroSearchVisible ? "nav-search-hidden" : ""}`}>
              <input
                ref={searchInputRef}
                type="search"
                placeholder="Busca por categoria o palabra clave..."
                className="nav-search-input bg-transparent text-[color:var(--sw-search-text)] placeholder:text-[color:var(--sw-search-placeholder)] focus:outline-none [&::-webkit-search-cancel-button]:appearance-none"
                onFocus={() => setIsSearchFocused(true)}
                onBlur={() => setIsSearchFocused(false)}
              />
              <button
                type="button"
                className="nav-search-icon"
                aria-label="Buscar"
                onClick={() => searchInputRef.current?.focus()}
              >
                <Search className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <nav className="hidden md:flex items-center gap-3 text-sm font-semibold text-[color:var(--sw-nav-text)]">
              <Link href={isDirectorio ? "/" : "/directorio"} className="transition-opacity hover:opacity-70">
                {isDirectorio ? "Inicio" : "Directorio"}
              </Link>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}
