import Link from "next/link";
import { notFound } from "next/navigation";
import InterestButton from "@/components/mvp/interest-button";
import { getDirectoryItemBySlug } from "@/lib/mvp-storage";

export default async function DirectorioDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = getDirectoryItemBySlug(slug);

  if (!item) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-white px-4 pb-16 pt-[calc(var(--navbar-height,56px)+24px)] sm:px-6">
      <div className="mx-auto w-full max-w-3xl rounded-xl border border-neutral-200 bg-[#fafafa] p-6">
        <Link href="/directorio" className="text-sm text-[#f18db1] underline">
          Volver al listado
        </Link>
        <p className="mt-4 text-xs font-semibold text-[#f18db1]">{item.category}</p>
        <h1 className="mt-1 text-2xl font-semibold text-neutral-800">{item.name}</h1>
        <p className="mt-3 text-sm text-neutral-700">{item.description}</p>
        <p className="mt-2 text-sm text-neutral-600">Zona: {item.zone}</p>

        <div className="mt-4 flex flex-wrap gap-3 text-sm">
          <a
            href={item.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="rounded-md border border-neutral-300 px-3 py-2"
          >
            Instagram
          </a>
          <a
            href={item.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="rounded-md border border-neutral-300 px-3 py-2"
          >
            WhatsApp
          </a>
        </div>

        <InterestButton slug={item.slug} />
      </div>
    </main>
  );
}
