import { promises as fs } from "fs";
import path from "path";
import directoryData from "@/data/directory.json";

export type DirectoryItem = {
  id: string;
  slug: string;
  name: string;
  description: string;
  category: string;
  zone: string;
  instagramUrl: string;
  whatsappUrl: string;
};

export type EventType = "view_interest";

export type DirectoryEvent = {
  slug: string;
  eventType: EventType;
  timestamp: string;
};

const EVENTS_PATH = path.join(process.cwd(), "data", "events.json");

export function getDirectoryItems(): DirectoryItem[] {
  return directoryData as DirectoryItem[];
}

export function getDirectoryItemBySlug(slug: string): DirectoryItem | undefined {
  return getDirectoryItems().find((item) => item.slug === slug);
}

export async function readEvents(): Promise<DirectoryEvent[]> {
  try {
    const raw = await fs.readFile(EVENTS_PATH, "utf-8");
    return JSON.parse(raw) as DirectoryEvent[];
  } catch {
    return [];
  }
}

export async function appendEvent(event: DirectoryEvent): Promise<void> {
  const events = await readEvents();
  events.push(event);
  await fs.writeFile(EVENTS_PATH, JSON.stringify(events, null, 2), "utf-8");
}
