"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useAcademy } from "@/context/AcademyContext";
import { BrandLogo, CloseIcon, LockIcon, UserIcon } from "@/components/Icons";
import { ErpOverview } from "./ErpOverview";
import { ErpEnrollments } from "./ErpEnrollments";
import { ErpCourses } from "./ErpCourses";
import { ErpStudents } from "./ErpStudents";
import { ErpSettings } from "./ErpSettings";

type ErpTab = "overview" | "enrollments" | "courses" | "students" | "settings";

const TAB_TITLES: Record<ErpTab, { title: string; subtitle: string }> = {
  overview: {
    title: "Executive Overview",
    subtitle: "Real-time revenue, pending scanner verifications, and catalog health.",
  },
  enrollments: {
    title: "Enrollments & Payment Verification",
    subtitle: "Verify UPI scanner screenshots and approve student Classroom access.",
  },
  courses: {
    title: "Course Catalog Manager",
    subtitle: "Create, edit, and publish courses synced live to the storefront.",
  },
  students: {
    title: "Students & Accounts",
    subtitle: "Manage registered learners and monitor enrollment activity.",
  },
  settings: {
    title: "System & Payment Settings",
    subtitle: "Configure UPI scanner ID, promo codes, and live site banners.",
  },
};

export function AdminErpDashboard() {
  const { user, login, register, logout, enrollments, refreshData } = useAcademy();
  const [activeTab, setActiveTab] = useState<ErpTab>("overview");
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const [authMode, setAuthMode] = useState<"login" | "register">("login");
  const [adminName, setAdminName] = useState("");
  const [adminEmail, setAdminEmail] = useState("");
  const [adminPassword, setAdminPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [authSubmitting, setAuthSubmitting] = useState(false);

  const pendingCount = enrollments.filter((e) => e.status === "pending").length;

  const handleAdminAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    setAuthSubmitting(true);
    const res =
      authMode === "login"
        ? await login(adminEmail, adminPassword)
        : await register(adminName, adminEmail, adminPassword, "admin");
    setAuthSubmitting(false);

    if (!res.ok) {
      setAuthError(res.error ?? "Authentication failed.");
      return;
    }
    setAdminPassword("");
  };

  if (!user || user.role !== "admin") {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-4 py-16">
        <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-lg shadow-slate-200/60 sm:p-10 animate-fade-in">
          <div className="flex flex-col items-center text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
              <LockIcon className="h-7 w-7" />
            </div>
            <span className="mt-4 text-[11px] font-bold uppercase tracking-widest text-indigo-600">
              Standalone Admin ERP
            </span>
            <h1 className="mt-1 text-2xl font-bold text-slate-900">TechIT ERP Portal</h1>
            <p className="mt-1.5 text-sm text-slate-500">
              {user && user.role !== "admin"
                ? `Signed in as ${user.email} (Student). Sign in or create an Admin account below.`
                : "Sign in or create an Administrator account to open the ERP workspace."}
            </p>
          </div>

          <div className="mt-6 grid grid-cols-2 rounded-xl border border-slate-200 bg-slate-50 p-1 text-xs font-semibold">
            <button
              type="button"
              onClick={() => {
                setAuthMode("login");
                setAuthError("");
              }}
              className={`rounded-lg py-2 transition-all ${
                authMode === "login" ? "bg-white text-slate-900 shadow-xs" : "text-slate-500"
              }`}
            >
              Admin Sign In
            </button>
            <button
              type="button"
              onClick={() => {
                setAuthMode("register");
                setAuthError("");
              }}
              className={`rounded-lg py-2 transition-all ${
                authMode === "register" ? "bg-white text-slate-900 shadow-xs" : "text-slate-500"
              }`}
            >
              Create Admin
            </button>
          </div>

          <form onSubmit={handleAdminAuth} className="mt-5 space-y-3.5">
            {authMode === "register" && (
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Admin Name
                </label>
                <input
                  type="text"
                  required
                  value={adminName}
                  onChange={(e) => setAdminName(e.target.value)}
                  placeholder="e.g. Rajat Singh"
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none"
                />
              </div>
            )}

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Admin Email
              </label>
              <input
                type="email"
                required
                value={adminEmail}
                onChange={(e) => setAdminEmail(e.target.value)}
                placeholder="admin@techit.academy"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">Password</label>
              <input
                type="password"
                required
                minLength={6}
                value={adminPassword}
                onChange={(e) => setAdminPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none"
              />
            </div>

            {authError && (
              <p className="rounded-lg bg-rose-50 px-3 py-2 text-xs font-medium text-rose-600">
                {authError}
              </p>
            )}

            <button
              type="submit"
              disabled={authSubmitting}
              className="w-full rounded-xl bg-slate-900 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-600 disabled:opacity-60"
            >
              {authSubmitting
                ? "Please wait..."
                : authMode === "login"
                ? "Sign In to ERP"
                : "Create Admin & Open ERP"}
            </button>
          </form>

          <div className="mt-5 text-center">
            <Link
              href="/"
              className="text-xs font-semibold text-slate-500 hover:text-slate-800"
            >
              ← Back to Public Website
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const navItems: Array<{
    id: ErpTab;
    label: string;
    badge?: number;
    icon: React.ReactNode;
  }> = [
    {
      id: "overview",
      label: "Overview",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4 shrink-0">
          <rect width="7" height="9" x="3" y="3" rx="1" />
          <rect width="7" height="5" x="14" y="3" rx="1" />
          <rect width="7" height="9" x="14" y="12" rx="1" />
          <rect width="7" height="5" x="3" y="16" rx="1" />
        </svg>
      ),
    },
    {
      id: "enrollments",
      label: "Enrollments & Payments",
      badge: pendingCount,
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4 shrink-0">
          <rect width="20" height="14" x="2" y="5" rx="2" />
          <line x1="2" x2="22" y1="10" y2="10" />
        </svg>
      ),
    },
    {
      id: "courses",
      label: "Course Manager",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4 shrink-0">
          <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
        </svg>
      ),
    },
    {
      id: "students",
      label: "Students & Users",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4 shrink-0">
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      ),
    },
    {
      id: "settings",
      label: "Site Settings",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4 shrink-0">
          <circle cx="12" cy="12" r="3" />
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
        </svg>
      ),
    },
  ];

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between bg-white p-5">
      <div>
        <div className="flex items-center justify-between border-b border-slate-100 pb-5">
          <div className="flex items-center gap-2.5">
            <BrandLogo className="w-8 h-8" />
            <div>
              <div className="text-sm font-extrabold tracking-tight text-slate-900">
                TechIT ERP
              </div>
              <div className="text-[10px] font-bold uppercase tracking-widest text-indigo-600">
                Admin Console
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setMobileSidebarOpen(false)}
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 lg:hidden"
            aria-label="Close sidebar"
          >
            <CloseIcon className="w-5 h-5" />
          </button>
        </div>

        <div className="mt-6 text-[10px] font-bold uppercase tracking-widest text-slate-400 px-3">
          ERP Modules
        </div>
        <nav className="mt-2 space-y-1.5">
          {navItems.map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveTab(item.id);
                  setMobileSidebarOpen(false);
                }}
                className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm font-semibold transition-all ${
                  active
                    ? "bg-slate-900 text-white shadow-sm"
                    : "text-slate-600 hover:bg-slate-100/80 hover:text-slate-900"
                }`}
              >
                <span className="flex items-center gap-2.5">
                  {item.icon}
                  <span>{item.label}</span>
                </span>
                {typeof item.badge === "number" && item.badge > 0 && (
                  <span className="rounded-full bg-amber-500 px-2 py-0.5 text-[11px] font-bold text-white">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="space-y-2.5 border-t border-slate-100 pt-4">
        <div className="flex items-center gap-2.5 rounded-xl border border-slate-200/80 bg-slate-50 px-3 py-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-100 text-indigo-700">
            <UserIcon className="w-4 h-4" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="truncate text-xs font-bold text-slate-900">{user.name}</div>
            <div className="truncate text-[11px] text-slate-500">{user.email}</div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => void refreshData()}
            className="rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            Sync DB
          </button>
          <Link
            href="/"
            target="_blank"
            className="rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-center text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            Storefront ↗
          </Link>
        </div>

        <button
          type="button"
          onClick={logout}
          className="w-full rounded-xl bg-slate-900 py-2 text-xs font-semibold text-white transition-colors hover:bg-rose-600"
        >
          Sign Out
        </button>
      </div>
    </div>
  );

  const meta = TAB_TITLES[activeTab];

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50/70">
      <aside className="hidden w-68 shrink-0 border-r border-slate-200 bg-white lg:block">
        {sidebarContent}
      </aside>

      {mobileSidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs"
            onClick={() => setMobileSidebarOpen(false)}
          />
          <aside className="relative z-10 w-72 border-r border-slate-200 bg-white shadow-2xl">
            {sidebarContent}
          </aside>
        </div>
      )}

      <div className="flex flex-1 flex-col overflow-y-auto">
        <div className="flex items-center justify-between border-b border-slate-200/80 bg-white px-5 py-4 lg:px-10 lg:py-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileSidebarOpen(true)}
              className="rounded-lg border border-slate-200 p-2 text-slate-700 hover:bg-slate-50 lg:hidden"
              aria-label="Open ERP sidebar"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
                <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
              </svg>
            </button>
            <div>
              <div className="text-[11px] font-bold uppercase tracking-widest text-slate-400">
                TechIT ERP / {activeTab}
              </div>
              <h1 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                {meta.title}
              </h1>
              <p className="text-xs text-slate-500 sm:text-sm">{meta.subtitle}</p>
            </div>
          </div>

          <div className="hidden sm:inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            Live Backend Connected
          </div>
        </div>

        <main className="flex-1 p-5 sm:p-8 lg:p-10">
          {activeTab === "overview" && (
            <ErpOverview onNavigateTab={(tab) => setActiveTab(tab)} />
          )}
          {activeTab === "enrollments" && <ErpEnrollments />}
          {activeTab === "courses" && <ErpCourses />}
          {activeTab === "students" && <ErpStudents />}
          {activeTab === "settings" && <ErpSettings />}
        </main>
      </div>
    </div>
  );
}
