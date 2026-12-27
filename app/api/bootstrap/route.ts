import { NextResponse } from "next/server";
import { readDb } from "@/lib/server-db";

export async function GET() {
  const db = await readDb();
  const safeUsers = db.users.map(({ password: _p, ...rest }) => {
    void _p;
    return rest;
  });

  return NextResponse.json({
    courses: db.courses,
    enrollments: db.enrollments,
    settings: db.settings,
    users: safeUsers,
  });
}
