import { NextResponse } from "next/server";
import { readDb, writeDb, type EnrollmentStatus } from "@/lib/server-db";

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const body = (await req.json()) as { status?: EnrollmentStatus };
    if (!body.status || !["pending", "approved", "rejected"].includes(body.status)) {
      return NextResponse.json({ error: "Valid status is required." }, { status: 400 });
    }

    const db = await readDb();
    const idx = db.enrollments.findIndex((e) => e.id === id);
    if (idx === -1) {
      return NextResponse.json({ error: "Enrollment not found." }, { status: 404 });
    }

    db.enrollments[idx] = { ...db.enrollments[idx], status: body.status };
    await writeDb(db);

    return NextResponse.json({ enrollment: db.enrollments[idx] });
  } catch {
    return NextResponse.json({ error: "Failed to update enrollment." }, { status: 400 });
  }
}
