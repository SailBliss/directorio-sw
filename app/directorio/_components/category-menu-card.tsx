"use client";

import { useMemo, useState } from "react";
import {
  BadgePercent,
  ChevronDown,
  ChevronRight,
  Folder,
  HardDrive,
  Home,
  Music,
  Smartphone,
  Sparkles,
  Tag,
} from "lucide-react";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";

type CategoryMenuCardProps = {
  items: string[];
  count: number;
  value?: string | null;
  onSelectCategory: (value: string) => void;
};

const ICON_POOL = [Home, Music, Smartphone, HardDrive, Tag];

const QUICK_FILTERS = [
  { label: "New Arrival", icon: Sparkles },
  { label: "Best Seller", icon: Sparkles },
  { label: "On Discount", icon: BadgePercent },
];

export default function CategoryMenuCard({
  items,
  count,
  value,
  onSelectCategory,
}: CategoryMenuCardProps) {
  const [open, setOpen] = useState(true);
  const active = value ?? "";
  const treeItems = useMemo(() => {
    return items.map((label, index) => ({
      label,
      value: label,
      icon: ICON_POOL[index % ICON_POOL.length],
    }));
  }, [items]);

  return (
    <div className="space-y-4">
      <Collapsible open={open} onOpenChange={setOpen}>
        <CollapsibleTrigger
          aria-expanded={open}
          className="flex h-10 w-full items-center gap-2 rounded-full bg-neutral-100 px-3 text-sm text-neutral-800 transition hover:bg-neutral-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f18db1]"
        >
          <Folder className="h-4 w-4 text-neutral-500" aria-hidden="true" />
          <span className="flex-1 text-left text-[13px] font-medium">All Product</span>
          <span className="rounded-full bg-[#f18db1] px-2 py-0.5 text-[11px] font-semibold text-white">
            {count}
          </span>
          <ChevronDown
            className={`h-4 w-4 text-neutral-500 transition-transform ${open ? "rotate-180" : ""}`}
            aria-hidden="true"
          />
        </CollapsibleTrigger>

        <CollapsibleContent className="pt-3">
          <div className="relative pl-7">
            <div className="absolute left-3 top-2 h-[calc(100%-8px)] w-px bg-[rgba(62,64,63,0.1)]" aria-hidden="true" />
            <div className="space-y-1">
              {treeItems.map((item) => {
                const Icon = item.icon;
                const isActive = active === item.value;
                return (
                  <button
                    key={item.value}
                    type="button"
                    onClick={() => onSelectCategory(item.value)}
                    className={`group relative flex h-9 w-full items-center gap-2 rounded-lg px-2 text-left text-[13px] transition hover:bg-[rgba(62,64,63,0.05)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f18db1] ${
                      isActive ? "text-[#3e403f]" : "text-neutral-600"
                    }`}
                  >
                    <span className="absolute left-1.5 top-1/2 h-px w-3 -translate-y-1/2 bg-[rgba(62,64,63,0.1)]" aria-hidden="true" />
                    <Icon className="h-4 w-4 text-neutral-500" aria-hidden="true" />
                    <span className="flex-1">{item.label}</span>
                    {isActive ? (
                      <span className="h-2 w-2 rounded-full bg-[#f18db1]" aria-hidden="true" />
                    ) : null}
                  </button>
                );
              })}
            </div>
          </div>
        </CollapsibleContent>
      </Collapsible>

      <div className="space-y-2">
        {QUICK_FILTERS.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.label}
              type="button"
              className="flex h-10 w-full items-center gap-2 rounded-lg px-2 text-[13px] text-neutral-600 transition hover:bg-[rgba(62,64,63,0.05)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f18db1]"
            >
              <Icon className="h-4 w-4 text-neutral-500" aria-hidden="true" />
              <span className="flex-1 text-left">{item.label}</span>
              <ChevronRight className="h-4 w-4 text-neutral-400" aria-hidden="true" />
            </button>
          );
        })}
      </div>
    </div>
  );
}
