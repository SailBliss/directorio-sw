import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#f5f5f7] px-4 pb-16 pt-[calc(var(--navbar-height,56px)+32px)] sm:px-6">
      <section className="mx-auto mt-8 w-full max-w-3xl rounded-2xl border border-neutral-200 bg-white p-8 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#f18db1]">PoC</p>
        <h1 className="mt-3 text-3xl font-semibold text-neutral-800">
          Directorio SW - Flujo End-to-End
        </h1>
        <p className="mt-4 text-sm text-neutral-600">
          Demostracion simple: busqueda, detalle, evento y confirmacion visible.
        </p>
        <div className="mt-6">
          <Link
            href="/directorio"
            className="inline-flex rounded-md bg-[#f18db1] px-5 py-3 text-sm font-semibold text-white"
          >
            Ir al directorio sencillo
          </Link>
        </div>
      </section>
    </main>
  );
}
