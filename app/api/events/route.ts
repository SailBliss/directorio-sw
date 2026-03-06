import { NextResponse } from "next/server";
import {
  appendEvent,
  getDirectoryItemBySlug,
  type DirectoryEvent,
  type EventType,
} from "@/lib/mvp-storage";

const ALLOWED_EVENT_TYPES: EventType[] = ["view_interest"];

type EventBody = {
  slug?: string;
  eventType?: string;
  timestamp?: string;
};

export async function POST(request: Request) {
  let body: EventBody;

  try {
    body = (await request.json()) as EventBody;
  } catch {
    return NextResponse.json(
      { ok: false, message: "JSON invalido" },
      { status: 400 }
    );
  }

  const slug = (body.slug ?? "").trim();
  if (!slug) {
    return NextResponse.json(
      { ok: false, message: "slug requerido" },
      { status: 400 }
    );
  }

  const eventType = (body.eventType ?? "").trim() as EventType;
  if (!ALLOWED_EVENT_TYPES.includes(eventType)) {
    return NextResponse.json(
      { ok: false, message: "eventType invalido" },
      { status: 400 }
    );
  }

  const exists = getDirectoryItemBySlug(slug);
  if (!exists) {
    return NextResponse.json(
      { ok: false, message: "Emprendimiento no encontrado" },
      { status: 404 }
    );
  }

  const event: DirectoryEvent = {
    slug,
    eventType,
    timestamp: body.timestamp ?? new Date().toISOString(),
  };

  await appendEvent(event);

  return NextResponse.json(
    { ok: true, message: "Evento guardado" },
    { status: 201 }
  );
}
