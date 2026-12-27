"use client";

import React from "react";
import { useAcademy } from "@/context/AcademyContext";
import { ErpActionMenu } from "./ErpActionMenu";

interface ErpOverviewProps {
  onNavigateTab: (tab: "enrollments" | "courses" | "students" | "settings") => void;
}

export function ErpOverview({ onNavigateTab }: ErpOverviewProps) {
  const { courses, enrollments, usersList, settings, updateEnrollmentStatus } = useAcademy();

  const pendingEnrollments = enrollments.filter((e) => e.status === "pending");
  const approvedEnrollments = enrollments.filter((e) => e.status === "approved");
  const totalRevenueInr = approvedEnrollments.reduce(
    (sum, e) => sum + (e.totalAmountInr || 0),
    0
  );
  const studentsCount = usersList.filter((u) => u.role === "student").length;

  const stats = [
    {
      label: "Approved Revenue",
      value: `₹${totalRevenueInr.toLocaleString("en-IN")}`,
      sub: `${approvedEnrollments.length} verified enrollments`,
      tone: "text-emerald-600 bg-emerald-50 border-emerald-200/70",
    },
    {
      label: "Pending Verification",
      value: String(pendingEnrollments.length),
      sub: "Scanner screenshots awaiting review",
      tone: "text-amber-600 bg-amber-50 border-amber-200/70",
    },
    {
      label: "Published Courses",
      value: String(courses.length),
      sub: "Live in marketplace",
      tone: "text-blue-600 bg-blue-50 border-blue-200/70",
    },
    {
      label: "Registered Learners",
      value: String(studentsCount),
      sub: "Active student accounts",
      tone: "text-indigo-600 bg-indigo-50 border-indigo-200/70",
    },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-all hover:shadow-md"
          >
            <span className={`inline-block rounded-lg border px-2.5 py-1 text-xs font-bold ${stat.tone}`}>
              {stat.label}
            </span>
            <div className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900">
              {stat.value}
            </div>
            <div className="mt-1 text-xs text-slate-500">{stat.sub}</div>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-8 rounded-2xl border border-slate-200 bg-white shadow-xs overflow-visible">
          <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
            <h2 className="text-base font-bold text-slate-900">Recent Enrollment Activity</h2>
            <button
              type="button"
              onClick={() => onNavigateTab("enrollments")}
              className="text-xs font-semibold text-blue-600 hover:underline"
            >
              Open Full Queue →
            </button>
          </div>

          {enrollments.length === 0 ? (
            <div className="p-10 text-center text-sm text-slate-500">
              No enrollments submitted yet. Student payment requests will appear here.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm">
                <thead className="border-b border-slate-200 bg-slate-50/70 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  <tr>
                    <th className="px-5 py-3">Student</th>
                    <th className="px-5 py-3">UTR</th>
                    <th className="px-5 py-3">Amount</th>
                    <th className="px-5 py-3">Status</th>
                    <th className="px-5 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {enrollments.slice(0, 5).map((enr) => (
                    <tr key={enr.id} className="hover:bg-slate-50/60">
                      <td className="px-5 py-3.5">
                        <div className="font-semibold text-slate-900">{enr.studentName}</div>
                        <div className="text-xs text-slate-500">{enr.email}</div>
                      </td>
                      <td className="px-5 py-3.5 font-mono text-xs text-slate-600">
                        {enr.utrNumber}
                      </td>
                      <td className="px-5 py-3.5 font-bold text-slate-900">
                        {enr.totalAmountLabel}
                      </td>
                      <td className="px-5 py-3.5">
                        <span
                          className={`inline-block rounded-full px-2.5 py-0.5 text-[10px] font-bold capitalize ${
                            enr.status === "approved"
                              ? "bg-emerald-50 text-emerald-700"
                              : enr.status === "rejected"
                              ? "bg-rose-50 text-rose-700"
                              : "bg-amber-50 text-amber-700"
                          }`}
                        >
                          {enr.status}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        <ErpActionMenu
                          items={[
                            {
                              label: "View in Enrollments",
                              onClick: () => onNavigateTab("enrollments"),
                            },
                            {
                              label: "Approve Access",
                              tone: "success",
                              onClick: () => void updateEnrollmentStatus(enr.id, "approved"),
                            },
                            {
                              label: "Reject",
                              tone: "danger",
                              onClick: () => void updateEnrollmentStatus(enr.id, "rejected"),
                            },
                          ]}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="lg:col-span-4 space-y-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <h2 className="text-base font-bold text-slate-900">Quick ERP Actions</h2>
            <div className="mt-4 grid gap-3">
              <button
                type="button"
                onClick={() => onNavigateTab("enrollments")}
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-left text-sm font-semibold text-slate-800 transition-colors hover:border-blue-200 hover:bg-blue-50/50"
              >
                <span>Review Payment Screenshots</span>
                <span className="rounded-full bg-amber-500 px-2 py-0.5 text-xs text-white">
                  {pendingEnrollments.length}
                </span>
              </button>
              <button
                type="button"
                onClick={() => onNavigateTab("courses")}
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-left text-sm font-semibold text-slate-800 transition-colors hover:border-blue-200 hover:bg-blue-50/50"
              >
                <span>Manage Course Catalog</span>
                <span className="text-xs text-slate-500">{courses.length} active</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigateTab("students")}
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-left text-sm font-semibold text-slate-800 transition-colors hover:border-blue-200 hover:bg-blue-50/50"
              >
                <span>Student Accounts</span>
                <span className="text-xs text-slate-500">{studentsCount} learners</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigateTab("settings")}
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-left text-sm font-semibold text-slate-800 transition-colors hover:border-blue-200 hover:bg-blue-50/50"
              >
                <span>UPI Scanner &amp; Promo</span>
                <span className="font-mono text-xs text-blue-600">{settings.promoCode}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
