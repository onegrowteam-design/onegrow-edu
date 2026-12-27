"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAcademy } from "@/context/AcademyContext";
import {
  BrandLogo,
  CloseIcon,
  GraduationCapIcon,
  UserIcon,
} from "./Icons";

const HOME_LINKS = [
  { label: "Courses", href: "/#courses" },
  { label: "Paths", href: "/#paths" },
  { label: "Reviews", href: "/#reviews" },
];

export function Navbar() {
  const pathname = usePathname();
  const {
    currency,
    setCurrency,
    user,
    logout,
    setIsLoginOpen,
    approvedCourseIds,
    enrollments,
  } = useAcademy();

  const [mobileOpen, setMobileOpen] = useState(false);

  const hasClassroomAccess = approvedCourseIds.length > 0;
  const hasPendingEnrollment =
    Boolean(user) &&
    !hasClassroomAccess &&
    enrollments.some(
      (e) =>
        e.status === "pending" &&
        (e.userId === user?.id || e.email.toLowerCase() === user?.email.toLowerCase())
    );

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5 group">
          <BrandLogo className="w-8 h-8 transition-transform group-hover:scale-105" />
          <div className="flex flex-col leading-none">
            <span className="text-lg font-bold tracking-tight text-slate-900">
              TechIT<span className="text-blue-600">.</span>
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-widest text-slate-400">
              Academy
            </span>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-6">
          {HOME_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-600 transition-colors hover:text-blue-600"
            >
              {link.label}
            </Link>
          ))}

          {hasClassroomAccess && (
            <Link
              href="/classroom"
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-semibold transition-colors ${
                pathname === "/classroom"
                  ? "bg-blue-50 text-blue-700"
                  : "text-slate-700 hover:bg-slate-50 hover:text-blue-600"
              }`}
            >
              <GraduationCapIcon className="w-4 h-4" />
              <span>Classroom</span>
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-emerald-600 px-1.5 text-[11px] font-bold text-white">
                {approvedCourseIds.length}
              </span>
            </Link>
          )}
          {hasPendingEnrollment && (
            <Link
              href="/classroom"
              className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-800 hover:bg-amber-100"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-amber-500 animate-pulse" />
              <span>Pending Approval</span>
            </Link>
          )}
        </nav>

        <div className="flex items-center gap-2 sm:gap-2.5">
          <div
            className="hidden sm:inline-flex items-center rounded-lg border border-slate-200 bg-slate-50 p-0.5 text-xs font-semibold"
            role="group"
            aria-label="Currency selector"
          >
            <button
              type="button"
              onClick={() => setCurrency("INR")}
              className={`rounded-md px-2 py-1 transition-all ${
                currency === "INR"
                  ? "bg-white text-slate-900 shadow-xs"
                  : "text-slate-500 hover:text-slate-900"
              }`}
            >
              ₹ INR
            </button>
            <button
              type="button"
              onClick={() => setCurrency("USD")}
              className={`rounded-md px-2 py-1 transition-all ${
                currency === "USD"
                  ? "bg-white text-slate-900 shadow-xs"
                  : "text-slate-500 hover:text-slate-900"
              }`}
            >
              $ USD
            </button>
          </div>

          {user ? (
            <div className="hidden sm:flex items-center gap-2">
              <div className="inline-flex h-9 items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 text-xs font-semibold text-slate-800">
                <UserIcon className="w-3.5 h-3.5 text-blue-600" />
                <span className="max-w-[110px] truncate">{user.name}</span>
                {user.role === "admin" && (
                  <span className="rounded bg-indigo-100 px-1.5 py-0.5 text-[10px] font-bold text-indigo-700">
                    ADMIN
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={logout}
                className="h-9 rounded-lg border border-slate-200 px-3 text-xs font-semibold text-slate-600 hover:bg-slate-50 hover:text-slate-900"
              >
                Logout
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setIsLoginOpen(true)}
              className="hidden sm:inline-flex h-9 items-center justify-center rounded-lg bg-slate-900 px-4 text-sm font-semibold text-white transition-colors hover:bg-blue-600"
            >
              Sign In
            </button>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="inline-flex lg:hidden h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50"
            aria-label="Toggle menu"
          >
            {mobileOpen ? (
              <CloseIcon className="w-5 h-5" />
            ) : (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
                <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-2.5">
          {HOME_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              {link.label}
            </Link>
          ))}

          {hasClassroomAccess && (
            <Link
              href="/classroom"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-between rounded-lg bg-blue-50/70 px-3 py-2 text-sm font-semibold text-blue-700"
            >
              <span>Classroom</span>
              <span className="rounded-full bg-emerald-600 px-2 py-0.5 text-xs text-white">
                {approvedCourseIds.length} unlocked
              </span>
            </Link>
          )}
          {hasPendingEnrollment && (
            <Link
              href="/classroom"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-between rounded-lg bg-amber-50 px-3 py-2 text-sm font-semibold text-amber-800"
            >
              <span>Enrollment Status</span>
              <span className="text-xs font-bold">Pending Admin</span>
            </Link>
          )}

          <div className="flex items-center justify-between border-t border-slate-100 pt-3">
            <span className="text-xs font-semibold text-slate-500">Currency</span>
            <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setCurrency("INR")}
                className={`rounded-md px-2.5 py-1 ${
                  currency === "INR" ? "bg-white text-slate-900 shadow-xs" : "text-slate-500"
                }`}
              >
                ₹ INR
              </button>
              <button
                type="button"
                onClick={() => setCurrency("USD")}
                className={`rounded-md px-2.5 py-1 ${
                  currency === "USD" ? "bg-white text-slate-900 shadow-xs" : "text-slate-500"
                }`}
              >
                $ USD
              </button>
            </div>
          </div>

          {user ? (
            <button
              type="button"
              onClick={() => {
                logout();
                setMobileOpen(false);
              }}
              className="w-full rounded-xl border border-slate-200 py-2.5 text-sm font-semibold text-slate-700"
            >
              Logout ({user.name})
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                setIsLoginOpen(true);
              }}
              className="w-full rounded-xl bg-blue-600 py-2.5 text-sm font-semibold text-white"
            >
              Sign In / Create Account
            </button>
          )}
        </div>
      )}
    </header>
  );
}
