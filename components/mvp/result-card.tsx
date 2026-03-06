import Link from "next/link";
import type { DirectoryItem } from "@/lib/mvp-storage";

type ResultCardProps = {
  item: DirectoryItem;
};

export default function ResultCard({ item }: ResultCardProps) {
  return (
    <article className="rounded-xl border border-neutral-200 bg-white p-4">
      <p className="text-xs font-semibold text-[#f18db1]">{item.category}</p>
      <h2 className="mt-1 text-lg font-semibold text-neutral-800">{item.name}</h2>
      <p className="mt-2 text-sm text-neutral-600">{item.description}</p>
      <p className="mt-2 text-xs text-neutral-500">Zona: {item.zone}</p>
      <div className="mt-4">
        <Link
          href={`/directorio/${item.slug}`}
          className="inline-flex rounded-md bg-[#f18db1] px-3 py-2 text-sm font-semibold text-white"
        >
          Ver detalle
        </Link>
      </div>
    </article>
  );
}
