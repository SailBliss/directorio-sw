"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Heart, Image as ImageIcon } from "lucide-react";
import type { Listing } from "../data";

type ListingCardProps = {
  listing: Listing;
};

const getHighlightLabel = (listing: Listing) => {
  if (listing.isFeatured) return "Destacada";
  if (listing.isNew) return "Nuevo";
  if (listing.isVerified) return "Verificada";
  if (listing.isAliada) return "Aliada";
  return null;
};

const getContactUrl = (listing: Listing) => {
  return listing.whatsappUrl || listing.instagramUrl || "#";
};

const FALLBACK_IMAGES: Record<string, string> = {
  "Psicología": "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=80",
  Accesorios: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=800&q=80",
  Maquillaje: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=80",
  Moda: "https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=800&q=80",
  Inmuebles: "https://images.unsplash.com/photo-1502005097973-6a7082348e28?auto=format&fit=crop&w=800&q=80",
  "Decoración": "https://images.unsplash.com/photo-1502005097973-6a7082348e28?auto=format&fit=crop&w=800&q=80",
  Arte: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=800&q=80",
  Automotriz: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80",
  "Cuidado personal": "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=800&q=80",
  Maternidad: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=800&q=80",
  Mascotas: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=80",
  Gastronomía: "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?auto=format&fit=crop&w=800&q=80",
  Regalos: "https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=800&q=80",
  Educación: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80",
  Turismo: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80",
};

const DEFAULT_IMAGE =
  "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=800&q=80";

const LOGO_IMAGES: Record<string, string> = {
  "aura-psicologia-integral": "https://images.unsplash.com/photo-1545239351-1141bd82e8a6?auto=format&fit=crop&w=300&q=80",
  "luzia-accesorios": "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=300&q=80",
  "studio-nara": "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=300&q=80",
  "atelier-cereza": "https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=300&q=80",
  "casa-norte-inmuebles": "https://images.unsplash.com/photo-1502005097973-6a7082348e28?auto=format&fit=crop&w=300&q=80",
  "ritual-home": "https://images.unsplash.com/photo-1502005097973-6a7082348e28?auto=format&fit=crop&w=300&q=80",
  "galeria-nido": "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=300&q=80",
  motoluz: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=300&q=80",
  "clara-skin-lab": "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=300&q=80",
  "mundo-mama": "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=300&q=80",
  "patas-felices": "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=300&q=80",
  "senda-gastronomica": "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?auto=format&fit=crop&w=300&q=80",
  "estudio-regala": "https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=300&q=80",
  "lumen-edu": "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=300&q=80",
  "ruta-serena": "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=300&q=80",
  "minimal-lab": "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=300&q=80",
  "aura-pets": "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=300&q=80",
  "casa-lienzo": "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=300&q=80",
  "luxe-drive": "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=300&q=80",
  "nina-regalos": "https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=300&q=80",
};

const DEFAULT_LOGO =
  "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=300&q=80";
const DEFAULT_VIDEO =
  "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4";

const getListingImage = (listing: Listing) => {
  return listing.imageUrl || FALLBACK_IMAGES[listing.category] || DEFAULT_IMAGE;
};

const getListingLogo = (listing: Listing) => {
  return LOGO_IMAGES[listing.slug] || DEFAULT_LOGO;
};

const getListingVideo = () => DEFAULT_VIDEO;

export default function ListingCard({ listing }: ListingCardProps) {
  const highlightLabel = getHighlightLabel(listing);
  const contactUrl = getContactUrl(listing);
  const imageUrl = getListingImage(listing);
  const logoUrl = getListingLogo(listing);
  const videoUrl = getListingVideo();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const hoverTimerRef = useRef<number | null>(null);
  const touchTimerRef = useRef<number | null>(null);
  const [isReelActive, setIsReelActive] = useState(false);
  const playVideo = () => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = 0;
    const playPromise = video.play();
    if (playPromise) {
      playPromise.catch(() => {
        // Ignore aborted play/pause races during rapid hover changes.
      });
    }
  };

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (isReelActive) {
      video.currentTime = 0;
      const playPromise = video.play();
      if (playPromise) {
        playPromise.catch(() => {
          // Ignore autoplay blocks or play/pause races.
        });
      }
      return;
    }
    video.pause();
    video.currentTime = 0;
  }, [isReelActive]);

  return (
    <div
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl bg-transparent transition-transform duration-200 hover:-translate-y-1"
      onMouseEnter={() => {
        if (hoverTimerRef.current) {
          window.clearTimeout(hoverTimerRef.current);
        }
        hoverTimerRef.current = window.setTimeout(() => {
          setIsReelActive(true);
          playVideo();
        }, 800);
      }}
      onMouseLeave={() => {
        if (hoverTimerRef.current) {
          window.clearTimeout(hoverTimerRef.current);
          hoverTimerRef.current = null;
        }
        setIsReelActive(false);
        if (videoRef.current) {
          videoRef.current.pause();
          videoRef.current.currentTime = 0;
        }
      }}
      onTouchStart={() => {
        if (touchTimerRef.current) {
          window.clearTimeout(touchTimerRef.current);
        }
        touchTimerRef.current = window.setTimeout(() => {
          setIsReelActive(true);
          playVideo();
        }, 800);
      }}
      onTouchEnd={() => {
        if (touchTimerRef.current) {
          window.clearTimeout(touchTimerRef.current);
          touchTimerRef.current = null;
        }
        setIsReelActive(false);
        if (videoRef.current) {
          videoRef.current.pause();
          videoRef.current.currentTime = 0;
        }
      }}
      onTouchCancel={() => {
        if (touchTimerRef.current) {
          window.clearTimeout(touchTimerRef.current);
          touchTimerRef.current = null;
        }
        setIsReelActive(false);
        if (videoRef.current) {
          videoRef.current.pause();
          videoRef.current.currentTime = 0;
        }
      }}
    >
      <Link href={`/directorio/${listing.slug}`} className="absolute inset-0" aria-label={listing.name} />

      <div className="relative p-3">
        {imageUrl ? (
          <div
            className={`relative w-full overflow-hidden rounded-2xl bg-neutral-50 transition-[aspect-ratio] duration-200 ${
              isReelActive ? "aspect-[9/16]" : "aspect-[4/5]"
            }`}
          >
            <img
              src={imageUrl}
              alt={listing.name}
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-200 ${isReelActive ? "opacity-0" : "opacity-100"}`}
              loading="lazy"
            />
            <div
              className={`absolute inset-0 flex items-center justify-center bg-black/10 transition-opacity duration-200 ${isReelActive ? "opacity-100" : "opacity-0"}`}
            >
              <div className="relative aspect-[9/16] h-full overflow-hidden rounded-2xl bg-black">
                <video
                  ref={videoRef}
                  className="absolute inset-0 h-full w-full object-cover"
                  src={videoUrl}
                  poster={imageUrl}
                  muted
                  loop
                  playsInline
                  preload="auto"
                />
              </div>
            </div>
          </div>
        ) : (
          <div className="flex aspect-[4/5] w-full items-center justify-center rounded-2xl bg-neutral-50">
            <ImageIcon className="h-10 w-10 text-neutral-300" />
          </div>
        )}
        <div className="absolute bottom-0 left-6 translate-y-[10%]">
          <div className="h-16 w-16 overflow-hidden rounded-2xl border-4 border-[#f5f5f7] bg-white shadow-sm">
            <img
              src={logoUrl}
              alt={`${listing.name} logo`}
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>
        </div>
        {highlightLabel ? (
          <span
            className={`absolute right-6 top-6 px-2.5 py-1 text-[11px] font-normal text-white ${
              listing.isFeatured
                ? "featured-glass-pill"
                : "rounded-full border border-[rgba(241,141,177,0.3)] bg-[rgba(241,141,177,0.89)] shadow-[0_4px_30px_rgba(0,0,0,0.1)] backdrop-blur-[5px]"
            }`}
          >
            {highlightLabel}
          </span>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col gap-2 px-5 pt-4 pb-4">
        <h3 className="mt-1 line-clamp-2 text-base font-semibold text-[#3e403f]">{listing.name}</h3>
        <p className="line-clamp-2 text-sm text-neutral-500">{listing.description}</p>
      </div>

      <div className="grid grid-cols-2 gap-2 px-5 pb-5">
        <Button
          variant="outline"
          className="relative z-10 h-10 rounded-full border-[#f18db1] bg-[#f18db1] text-xs font-semibold text-white hover:bg-[#e97aa3] hover:border-[#e97aa3]"
          asChild
        >
          <Link href={`/directorio/${listing.slug}`}>Ver perfil</Link>
        </Button>
        <Button
          className="relative z-10 h-10 rounded-full border border-[#f18db1] bg-white text-xs font-semibold text-[#f18db1] hover:bg-[#f18db1] hover:text-white"
          asChild
        >
          <a href={contactUrl} target="_blank" rel="noreferrer">
            Contactar
          </a>
        </Button>
      </div>
    </div>
  );
}
