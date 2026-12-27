import { promises as fs } from "node:fs";
import path from "node:path";
import { COURSES, type Course } from "@/data/courses";

export type UserRole = "student" | "admin";
export type EnrollmentStatus = "pending" | "approved" | "rejected";

export interface DbUser {
  id: string;
  name: string;
  email: string;
  password: string;
  role: UserRole;
  createdAt: string;
}

export interface DbEnrollment {
  id: string;
  userId: string;
  studentName: string;
  email: string;
  phone: string;
  experienceLevel: string;
  courseIds: string[];
  totalAmountLabel: string;
  totalAmountInr: number;
  utrNumber: string;
  screenshotDataUrl: string;
  screenshotName: string;
  status: EnrollmentStatus;
  createdAt: string;
}

export interface SiteSettings {
  brandName: string;
  announcementText: string;
  upiId: string;
  promoCode: string;
  promoDiscountPercent: number;
  supportEmail: string;
}

export interface AcademyDatabase {
  users: DbUser[];
  courses: Course[];
  enrollments: DbEnrollment[];
  settings: SiteSettings;
}

const DB_PATH = path.join(process.cwd(), "data", "db.json");

const DEFAULT_DB: AcademyDatabase = {
  users: [
    {
      id: "admin-1",
      name: "Admin (TechIT)",
      email: "admin@techit.academy",
      password: "admin123",
      role: "admin",
      createdAt: "2026-01-01T00:00:00.000Z",
    },
    {
      id: "student-1",
      name: "Aryan Verma",
      email: "student@techit.academy",
      password: "student123",
      role: "student",
      createdAt: "2026-01-15T00:00:00.000Z",
    },
  ],
  courses: COURSES,
  enrollments: [],
  settings: {
    brandName: "TechIT Academy",
    announcementText: "2026 Cohorts Open • Use code TECHIT20 for 20% off",
    upiId: "techit.academy@upi",
    promoCode: "TECHIT20",
    promoDiscountPercent: 20,
    supportEmail: "support@techit.academy",
  },
};

export async function readDb(): Promise<AcademyDatabase> {
  try {
    const raw = await fs.readFile(DB_PATH, "utf-8");
    const parsed = JSON.parse(raw) as Partial<AcademyDatabase>;
    return {
      users: Array.isArray(parsed.users) && parsed.users.length > 0 ? parsed.users : DEFAULT_DB.users,
      courses:
        Array.isArray(parsed.courses) && parsed.courses.length > 0
          ? parsed.courses
          : DEFAULT_DB.courses,
      enrollments: Array.isArray(parsed.enrollments) ? parsed.enrollments : [],
      settings: parsed.settings ? { ...DEFAULT_DB.settings, ...parsed.settings } : DEFAULT_DB.settings,
    };
  } catch {
    await writeDb(DEFAULT_DB);
    return DEFAULT_DB;
  }
}

export async function writeDb(db: AcademyDatabase): Promise<void> {
  await fs.mkdir(path.dirname(DB_PATH), { recursive: true });
  await fs.writeFile(DB_PATH, JSON.stringify(db, null, 2), "utf-8");
}
