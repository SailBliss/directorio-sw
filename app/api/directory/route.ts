import { NextResponse } from "next/server";
import { getDirectoryItems } from "@/lib/mvp-storage";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = (searchParams.get("q") ?? "").trim().toLowerCase();
  const category = (searchParams.get("category") ?? "").trim().toLowerCase();

  const filtered = getDirectoryItems().filter((item) => {
    const matchesCategory = category ? item.category.toLowerCase() === category : true;
    if (!matchesCategory) return false;
    if (!q) return true;

    const haystack = `${item.name} ${item.description} ${item.category}`.toLowerCase();
    return haystack.includes(q);
  });

  return NextResponse.json({
    ok: true,
    count: filtered.length,
    data: filtered,
  });
}
