import { Suspense } from "react";
import DirectoryPageClient from "./directory-page";

export default function DirectorioPage() {
  return (
    <main className="min-h-screen bg-white">
      <Suspense fallback={null}>
        <DirectoryPageClient />
      </Suspense>
    </main>
  );
}
