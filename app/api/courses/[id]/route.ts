import { NextResponse } from "next/server";
import type { Course } from "@/data/courses";
import { readDb, writeDb } from "@/lib/server-db";

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const patch = (await req.json()) as Partial<Course>;
    const db = await readDb();

    const idx = db.courses.findIndex((c) => c.id === id);
    if (idx === -1) {
      return NextResponse.json({ error: "Course not found." }, { status: 404 });
    }

    db.courses[idx] = { ...db.courses[idx], ...patch, id };
    await writeDb(db);

    return NextResponse.json({ course: db.courses[idx] });
  } catch {
    return NextResponse.json({ error: "Failed to update course." }, { status: 400 });
  }
}

export async function DELETE(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const db = await readDb();
  const nextCourses = db.courses.filter((c) => c.id !== id);

  if (nextCourses.length === db.courses.length) {
    return NextResponse.json({ error: "Course not found." }, { status: 404 });
  }

  db.courses = nextCourses;
  await writeDb(db);
  return NextResponse.json({ ok: true });
}
