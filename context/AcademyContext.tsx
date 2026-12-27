"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  useSyncExternalStore,
} from "react";
import { COURSES, type Course } from "@/data/courses";
import type { Currency } from "@/lib/currency";
import type {
  DbEnrollment,
  EnrollmentStatus,
  SiteSettings,
  UserRole,
} from "@/lib/server-db";

export type { EnrollmentStatus, SiteSettings, UserRole };
export type EnrollmentRequest = DbEnrollment;

export interface AcademyUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  createdAt?: string;
}

interface ClientPrefs {
  currency: Currency;
  user: AcademyUser | null;
  cartIds: string[];
  completedLessons: Record<string, boolean>;
}

interface AcademyContextValue {
  currency: Currency;
  setCurrency: (c: Currency) => void;
  user: AcademyUser | null;
  login: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  register: (
    name: string,
    email: string,
    password: string,
    role?: UserRole
  ) => Promise<{ ok: boolean; error?: string }>;
  logout: () => void;
  courses: Course[];
  settings: SiteSettings;
  usersList: AcademyUser[];
  cartIds: string[];
  toggleCart: (courseId: string) => void;
  addMultipleToCart: (courseIds: string[]) => void;
  clearCart: () => void;
  enrollments: EnrollmentRequest[];
  submitEnrollment: (
    payload: Omit<EnrollmentRequest, "id" | "userId" | "status" | "createdAt">
  ) => Promise<EnrollmentRequest>;
  updateEnrollmentStatus: (enrollmentId: string, status: EnrollmentStatus) => Promise<void>;
  createCourse: (course: Partial<Course>) => Promise<{ ok: boolean; error?: string }>;
  updateCourse: (id: string, patch: Partial<Course>) => Promise<{ ok: boolean; error?: string }>;
  deleteCourse: (id: string) => Promise<void>;
  updateSettings: (patch: Partial<SiteSettings>) => Promise<void>;
  refreshData: () => Promise<void>;
  approvedCourseIds: string[];
  completedLessons: Record<string, boolean>;
  toggleLessonComplete: (lessonKey: string) => void;
  selectedCourse: Course | null;
  setSelectedCourse: (course: Course | null) => void;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  isLoginOpen: boolean;
  setIsLoginOpen: (open: boolean) => void;
  isDemoOpen: boolean;
  setIsDemoOpen: (open: boolean) => void;
}

const AcademyContext = createContext<AcademyContextValue | null>(null);

const PREFS_KEY = "techit_client_prefs_v2";
const PREFS_EVENT = "techit-client-prefs-update";

const DEFAULT_SETTINGS: SiteSettings = {
  brandName: "TechIT Academy",
  announcementText: "2026 Cohorts Open • Use code TECHIT20 for 20% off",
  upiId: "techit.academy@upi",
  promoCode: "TECHIT20",
  promoDiscountPercent: 20,
  supportEmail: "support@techit.academy",
};

const DEFAULT_PREFS: ClientPrefs = {
  currency: "INR",
  user: null,
  cartIds: [],
  completedLessons: {},
};

let cachedRaw: string | null = null;
let cachedParsed: ClientPrefs = DEFAULT_PREFS;

function getPrefsSnapshot(): ClientPrefs {
  if (typeof window === "undefined") return DEFAULT_PREFS;
  try {
    const raw = window.localStorage.getItem(PREFS_KEY);
    if (!raw) return DEFAULT_PREFS;
    if (raw === cachedRaw) return cachedParsed;
    cachedRaw = raw;
    const parsed = JSON.parse(raw) as Partial<ClientPrefs>;
    cachedParsed = {
      currency: parsed.currency ?? "INR",
      user: parsed.user ?? null,
      cartIds: Array.isArray(parsed.cartIds) ? parsed.cartIds : [],
      completedLessons: parsed.completedLessons ?? {},
    };
    return cachedParsed;
  } catch {
    return DEFAULT_PREFS;
  }
}

function getServerSnapshot(): ClientPrefs {
  return DEFAULT_PREFS;
}

function subscribePrefs(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  const handler = () => callback();
  window.addEventListener("storage", handler);
  window.addEventListener(PREFS_EVENT, handler);
  return () => {
    window.removeEventListener("storage", handler);
    window.removeEventListener(PREFS_EVENT, handler);
  };
}

function writePrefs(updater: (prev: ClientPrefs) => ClientPrefs) {
  if (typeof window === "undefined") return;
  const next = updater(getPrefsSnapshot());
  try {
    const serialized = JSON.stringify(next);
    cachedRaw = serialized;
    cachedParsed = next;
    window.localStorage.setItem(PREFS_KEY, serialized);
    window.dispatchEvent(new Event(PREFS_EVENT));
  } catch {
    // Ignore storage errors
  }
}

export function AcademyProvider({ children }: { children: React.ReactNode }) {
  const prefs = useSyncExternalStore(subscribePrefs, getPrefsSnapshot, getServerSnapshot);

  const [courses, setCourses] = useState<Course[]>(COURSES);
  const [enrollments, setEnrollments] = useState<EnrollmentRequest[]>([]);
  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SETTINGS);
  const [usersList, setUsersList] = useState<AcademyUser[]>([]);

  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isDemoOpen, setIsDemoOpen] = useState(false);

  const refreshData = useCallback(async () => {
    try {
      const res = await fetch("/api/bootstrap", { cache: "no-store" });
      if (!res.ok) return;
      const data = (await res.json()) as {
        courses?: Course[];
        enrollments?: EnrollmentRequest[];
        settings?: SiteSettings;
        users?: AcademyUser[];
      };
      if (Array.isArray(data.courses)) setCourses(data.courses);
      if (Array.isArray(data.enrollments)) setEnrollments(data.enrollments);
      if (data.settings) setSettings(data.settings);
      if (Array.isArray(data.users)) setUsersList(data.users);
    } catch {
      // Keep fallback data if network fails
    }
  }, []);

  useEffect(() => {
    const id = setTimeout(() => {
      void refreshData();
    }, 0);
    return () => clearTimeout(id);
  }, [refreshData]);

  const setCurrency = (currency: Currency) => {
    writePrefs((prev) => ({ ...prev, currency }));
  };

  const login = async (email: string, password: string) => {
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = (await res.json()) as { user?: AcademyUser; error?: string };
      if (!res.ok || !data.user) {
        return { ok: false, error: data.error ?? "Invalid credentials." };
      }
      writePrefs((prev) => ({ ...prev, user: data.user ?? null }));
      await refreshData();
      return { ok: true };
    } catch {
      return { ok: false, error: "Network error while signing in." };
    }
  };

  const register = async (
    name: string,
    email: string,
    password: string,
    role: UserRole = "student"
  ) => {
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password, role }),
      });
      const data = (await res.json()) as { user?: AcademyUser; error?: string };
      if (!res.ok || !data.user) {
        return { ok: false, error: data.error ?? "Registration failed." };
      }
      writePrefs((prev) => ({ ...prev, user: data.user ?? null }));
      await refreshData();
      return { ok: true };
    } catch {
      return { ok: false, error: "Network error while registering." };
    }
  };

  const logout = () => {
    writePrefs((prev) => ({ ...prev, user: null }));
  };

  const toggleCart = (courseId: string) => {
    writePrefs((prev) => ({
      ...prev,
      cartIds: prev.cartIds.includes(courseId)
        ? prev.cartIds.filter((id) => id !== courseId)
        : [...prev.cartIds, courseId],
    }));
  };

  const addMultipleToCart = (courseIds: string[]) => {
    writePrefs((prev) => ({
      ...prev,
      cartIds: Array.from(new Set([...prev.cartIds, ...courseIds])),
    }));
  };

  const clearCart = () => {
    writePrefs((prev) => ({ ...prev, cartIds: [] }));
  };

  const submitEnrollment = async (
    payload: Omit<EnrollmentRequest, "id" | "userId" | "status" | "createdAt">
  ) => {
    const res = await fetch("/api/enrollments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...payload,
        userId: prefs.user?.id ?? `guest-${payload.email.toLowerCase()}`,
      }),
    });
    const data = (await res.json()) as { enrollment: EnrollmentRequest };
    setEnrollments((prev) => [data.enrollment, ...prev]);
    clearCart();
    return data.enrollment;
  };

  const updateEnrollmentStatus = async (enrollmentId: string, status: EnrollmentStatus) => {
    const res = await fetch(`/api/enrollments/${enrollmentId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      setEnrollments((prev) =>
        prev.map((item) => (item.id === enrollmentId ? { ...item, status } : item))
      );
    }
  };

  const createCourse = async (course: Partial<Course>) => {
    const res = await fetch("/api/courses", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(course),
    });
    const data = (await res.json()) as { course?: Course; error?: string };
    if (!res.ok || !data.course) {
      return { ok: false, error: data.error ?? "Failed to create course." };
    }
    setCourses((prev) => [data.course!, ...prev]);
    return { ok: true };
  };

  const updateCourse = async (id: string, patch: Partial<Course>) => {
    const res = await fetch(`/api/courses/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(patch),
    });
    const data = (await res.json()) as { course?: Course; error?: string };
    if (!res.ok || !data.course) {
      return { ok: false, error: data.error ?? "Failed to update course." };
    }
    setCourses((prev) => prev.map((c) => (c.id === id ? data.course! : c)));
    return { ok: true };
  };

  const deleteCourse = async (id: string) => {
    const res = await fetch(`/api/courses/${id}`, { method: "DELETE" });
    if (res.ok) {
      setCourses((prev) => prev.filter((c) => c.id !== id));
    }
  };

  const updateSettings = async (patch: Partial<SiteSettings>) => {
    const res = await fetch("/api/settings", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(patch),
    });
    if (res.ok) {
      const data = (await res.json()) as { settings: SiteSettings };
      setSettings(data.settings);
    }
  };

  const userEnrollments = prefs.user
    ? enrollments.filter(
        (e) =>
          e.userId === prefs.user?.id ||
          e.email.toLowerCase() === prefs.user?.email.toLowerCase()
      )
    : [];

  const approvedCourseIds = Array.from(
    new Set(
      userEnrollments
        .filter((e) => e.status === "approved")
        .flatMap((e) => e.courseIds)
    )
  );

  const toggleLessonComplete = (lessonKey: string) => {
    writePrefs((prev) => ({
      ...prev,
      completedLessons: {
        ...prev.completedLessons,
        [lessonKey]: !prev.completedLessons[lessonKey],
      },
    }));
  };

  return (
    <AcademyContext.Provider
      value={{
        currency: prefs.currency,
        setCurrency,
        user: prefs.user,
        login,
        register,
        logout,
        courses,
        settings,
        usersList,
        cartIds: prefs.cartIds,
        toggleCart,
        addMultipleToCart,
        clearCart,
        enrollments,
        submitEnrollment,
        updateEnrollmentStatus,
        createCourse,
        updateCourse,
        deleteCourse,
        updateSettings,
        refreshData,
        approvedCourseIds,
        completedLessons: prefs.completedLessons,
        toggleLessonComplete,
        selectedCourse,
        setSelectedCourse,
        isCartOpen,
        setIsCartOpen,
        isLoginOpen,
        setIsLoginOpen,
        isDemoOpen,
        setIsDemoOpen,
      }}
    >
      {children}
    </AcademyContext.Provider>
  );
}

export function useAcademy() {
  const ctx = useContext(AcademyContext);
  if (!ctx) {
    throw new Error("useAcademy must be used inside AcademyProvider");
  }
  return ctx;
}
