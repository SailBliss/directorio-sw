import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    ok: true,
    message: "Hello World desde Next.js API",
    timestamp: new Date().toISOString(),
  });
}
