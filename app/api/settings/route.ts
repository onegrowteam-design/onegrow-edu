import { NextResponse } from "next/server";
import { readDb, writeDb, type SiteSettings } from "@/lib/server-db";

export async function GET() {
  const db = await readDb();
  return NextResponse.json({ settings: db.settings });
}

export async function PATCH(req: Request) {
  try {
    const patch = (await req.json()) as Partial<SiteSettings>;
    const db = await readDb();
    db.settings = { ...db.settings, ...patch };
    await writeDb(db);
    return NextResponse.json({ settings: db.settings });
  } catch {
    return NextResponse.json({ error: "Failed to update settings." }, { status: 400 });
  }
}
