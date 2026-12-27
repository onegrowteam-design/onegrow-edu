import { NextResponse } from "next/server";
import type { Course } from "@/data/courses";
import { readDb, writeDb } from "@/lib/server-db";

export async function GET() {
  const db = await readDb();
  return NextResponse.json({ courses: db.courses });
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as Partial<Course>;
    if (!body.title || !body.category) {
      return NextResponse.json({ error: "Title and category are required." }, { status: 400 });
    }

    const db = await readDb();
    const id =
      body.id?.trim() ||
      `${body.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "")}-${Date.now().toString().slice(-4)}`;

    const newCourse: Course = {
      id,
      slug: body.slug || id,
      title: body.title.trim(),
      subtitle: body.subtitle?.trim() || "Hands-on industry training program.",
      category: body.category,
      level: body.level || "Intermediate",
      format: body.format || "Live + Self-Paced",
      badge: body.badge?.trim() || undefined,
      rating: body.rating ?? 4.9,
      reviewsCount: body.reviewsCount ?? 42,
      studentsCount: body.studentsCount ?? 120,
      duration: body.duration?.trim() || "10 Weeks",
      lessonsCount: body.lessonsCount ?? 48,
      projectsCount: body.projectsCount ?? 4,
      priceInr: Number(body.priceInr) || 5999,
      originalPriceInr: Number(body.originalPriceInr) || 11999,
      priceUsd: Number(body.priceUsd) || 79,
      originalPriceUsd: Number(body.originalPriceUsd) || 149,
      accentColor: body.accentColor || "from-blue-600 to-indigo-600",
      techStack:
        Array.isArray(body.techStack) && body.techStack.length > 0
          ? body.techStack
          : ["Cloud", "Production Labs"],
      instructor: body.instructor ?? {
        name: "TechIT Senior Mentor",
        role: "Principal Engineer",
        experience: "10+ yrs",
      },
      outcomes:
        Array.isArray(body.outcomes) && body.outcomes.length > 0
          ? body.outcomes
          : [
              "Build and deploy production-ready real-world projects",
              "Master industry best practices with 1-on-1 mentor feedback",
            ],
      modules:
        Array.isArray(body.modules) && body.modules.length > 0
          ? body.modules
          : [
              {
                title: "Module 1: Core Foundations & Architecture",
                duration: "3 Weeks",
                lessons: [
                  "Environment setup & production tooling",
                  "Core architecture patterns & hands-on lab",
                ],
              },
              {
                title: "Module 2: Production Capstone & Deployment",
                duration: "4 Weeks",
                lessons: [
                  "End-to-end capstone build & testing",
                  "CI/CD deployment & monitoring",
                ],
              },
            ],
    };

    db.courses.unshift(newCourse);
    await writeDb(db);
    return NextResponse.json({ course: newCourse }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Failed to create course." }, { status: 400 });
  }
}
