import { NextResponse } from "next/server";
import { readDb, writeDb, type DbEnrollment } from "@/lib/server-db";

export async function GET() {
  const db = await readDb();
  return NextResponse.json({ enrollments: db.enrollments });
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as Partial<DbEnrollment>;
    if (!body.studentName || !body.email || !body.utrNumber || !body.screenshotDataUrl) {
      return NextResponse.json(
        { error: "Student details, UTR number, and payment screenshot are required." },
        { status: 400 }
      );
    }

    const db = await readDb();
    const entry: DbEnrollment = {
      id: `ENR-${Math.floor(100000 + Math.random() * 900000)}`,
      userId: body.userId || `guest-${body.email.toLowerCase()}`,
      studentName: body.studentName.trim(),
      email: body.email.trim(),
      phone: body.phone?.trim() || "",
      experienceLevel: body.experienceLevel || "Working Professional",
      courseIds: Array.isArray(body.courseIds) ? body.courseIds : [],
      totalAmountLabel: body.totalAmountLabel || "₹0",
      totalAmountInr: Number(body.totalAmountInr) || 0,
      utrNumber: body.utrNumber.trim(),
      screenshotDataUrl: body.screenshotDataUrl,
      screenshotName: body.screenshotName || "payment-proof.png",
      status: "pending",
      createdAt: new Date().toLocaleString(),
    };

    db.enrollments.unshift(entry);
    await writeDb(db);

    return NextResponse.json({ enrollment: entry }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Failed to submit enrollment." }, { status: 400 });
  }
}
