"use client";

import { Skeleton } from "@/components/ui/skeleton";
import type { Listing } from "../data";
import ListingCard from "./listing-card";

type ListingsGridProps = {
  listings: Listing[];
  loading: boolean;
};

export default function ListingsGrid({ listings, loading }: ListingsGridProps) {
  if (loading) {
    return (
      <div className="columns-1 gap-4 [column-fill:balance] md:columns-2 lg:columns-3 xl:columns-4">
        {Array.from({ length: 8 }).map((_, index) => (
          <div
            key={`skeleton-${index}`}
            className="mb-4 break-inside-avoid space-y-4 rounded-2xl border border-neutral-200 p-4"
          >
            <Skeleton className="h-36 w-full" />
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-2/3" />
            <div className="flex gap-2">
              <Skeleton className="h-6 w-16 rounded-full" />
              <Skeleton className="h-6 w-16 rounded-full" />
            </div>
            <Skeleton className="h-10 w-full" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="columns-1 gap-4 [column-fill:balance] md:columns-2 lg:columns-3 xl:columns-4">
      {listings.map((listing) => (
        <div key={listing.id} className="mb-4 break-inside-avoid">
          <ListingCard listing={listing} />
        </div>
      ))}
    </div>
  );
}
