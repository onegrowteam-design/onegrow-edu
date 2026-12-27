"use client";

import React, { useState } from "react";
import { useAcademy, type AcademyUser } from "@/context/AcademyContext";
import { CheckIcon, SearchIcon } from "@/components/Icons";
import { ErpActionMenu } from "./ErpActionMenu";

export function ErpStudents() {
  const { usersList, enrollments, courses, updateEnrollmentStatus } = useAcademy();
  const [roleFilter, setRoleFilter] = useState<"all" | "student" | "admin">("all");
  const [query, setQuery] = useState("");
  const [selectedUser, setSelectedUser] = useState<AcademyUser | null>(null);

  const filtered = usersList.filter((u) => {
    const matchesRole = roleFilter === "all" || u.role === roleFilter;
    const q = query.trim().toLowerCase();
    const matchesQ =
      !q || u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q);
    return matchesRole && matchesQ;
  });

  const getUserEnrollments = (u: AcademyUser) =>
    enrollments.filter(
      (e) => e.userId === u.id || e.email.toLowerCase() === u.email.toLowerCase()
    );

  if (selectedUser) {
    const userEnr = getUserEnrollments(selectedUser);
    const approvedEnr = userEnr.filter((e) => e.status === "approved");
    const pendingEnr = userEnr.filter((e) => e.status === "pending");
    const totalSpend = approvedEnr.reduce((sum, e) => sum + (e.totalAmountInr || 0), 0);

    return (
      <div className="space-y-6 animate-fade-in">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => setSelectedUser(null)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            ← Back to Students &amp; Accounts
          </button>
          <span
            className={`rounded-full px-3 py-1 text-xs font-bold uppercase ${
              selectedUser.role === "admin"
                ? "bg-indigo-50 text-indigo-700"
                : "bg-blue-50 text-blue-700"
            }`}
          >
            {selectedUser.role} Account
          </span>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
          <div className="flex flex-col gap-6 border-b border-slate-100 pb-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">{selectedUser.name}</h2>
              <p className="mt-1 text-sm text-slate-500">{selectedUser.email}</p>
            </div>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5">
                <div className="text-lg font-extrabold text-slate-900">{approvedEnr.length}</div>
                <div className="text-[11px] text-slate-500">Approved</div>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5">
                <div className="text-lg font-extrabold text-amber-600">{pendingEnr.length}</div>
                <div className="text-[11px] text-slate-500">Pending</div>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5">
                <div className="text-lg font-extrabold text-emerald-600">
                  ₹{totalSpend.toLocaleString("en-IN")}
                </div>
                <div className="text-[11px] text-slate-500">Total Spend</div>
              </div>
            </div>
          </div>

          <div className="mt-6">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700">
              Enrollment &amp; Payment History
            </h3>

            {userEnr.length === 0 ? (
              <div className="mt-4 rounded-xl border border-dashed border-slate-200 bg-slate-50/60 p-10 text-center text-sm text-slate-500">
                This user has not submitted any course enrollments yet.
              </div>
            ) : (
              <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full border-collapse text-left text-sm">
                  <thead className="border-b border-slate-200 bg-slate-50 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    <tr>
                      <th className="px-4 py-3">Enrollment ID</th>
                      <th className="px-4 py-3">Courses</th>
                      <th className="px-4 py-3">Amount &amp; UTR</th>
                      <th className="px-4 py-3">Status</th>
                      <th className="px-4 py-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {userEnr.map((enr) => {
                      const titles = enr.courseIds
                        .map((id) => courses.find((c) => c.id === id)?.title ?? id)
                        .join(", ");
                      return (
                        <tr key={enr.id} className="hover:bg-slate-50/60">
                          <td className="px-4 py-3.5 font-mono text-xs font-bold text-slate-700">
                            {enr.id}
                          </td>
                          <td className="px-4 py-3.5 text-xs font-semibold text-slate-900">
                            {titles}
                          </td>
                          <td className="px-4 py-3.5 text-xs">
                            <div className="font-bold text-slate-900">{enr.totalAmountLabel}</div>
                            <div className="font-mono text-slate-500">UTR: {enr.utrNumber}</div>
                          </td>
                          <td className="px-4 py-3.5">
                            <span
                              className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold capitalize ${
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
                          <td className="px-4 py-3.5 text-right">
                            {enr.status !== "approved" ? (
                              <button
                                type="button"
                                onClick={() => void updateEnrollmentStatus(enr.id, "approved")}
                                className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700"
                              >
                                <CheckIcon className="w-3.5 h-3.5" />
                                Approve Access
                              </button>
                            ) : (
                              <button
                                type="button"
                                onClick={() => void updateEnrollmentStatus(enr.id, "rejected")}
                                className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-100"
                              >
                                Revoke
                              </button>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {(["all", "student", "admin"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setRoleFilter(tab)}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold capitalize transition-all ${
                roleFilter === tab
                  ? "bg-slate-900 text-white"
                  : "border border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100"
              }`}
            >
              {tab === "all" ? "All Accounts" : `${tab}s`}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search name or email..."
            className="w-full rounded-lg border border-slate-200 bg-slate-50/60 py-1.5 pl-9 pr-3 text-xs text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      <div className="overflow-visible rounded-2xl border border-slate-200 bg-white shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50/80 text-[11px] font-bold uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-5 py-3.5">Student / User</th>
                <th className="px-5 py-3.5">Email</th>
                <th className="px-5 py-3.5">Role</th>
                <th className="px-5 py-3.5">Enrollments</th>
                <th className="px-5 py-3.5">Classroom Status</th>
                <th className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((u) => {
                const userEnr = getUserEnrollments(u);
                const approvedCount = userEnr.filter((e) => e.status === "approved").length;
                const pendingCount = userEnr.filter((e) => e.status === "pending").length;

                return (
                  <tr key={u.id} className="transition-colors hover:bg-slate-50/70">
                    <td className="px-5 py-4 font-semibold text-slate-900">{u.name}</td>
                    <td className="px-5 py-4 text-xs text-slate-600">{u.email}</td>
                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase ${
                          u.role === "admin"
                            ? "bg-indigo-50 text-indigo-700"
                            : "bg-blue-50 text-blue-700"
                        }`}
                      >
                        {u.role}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-xs text-slate-600">
                      {userEnr.length} total ({approvedCount} approved)
                    </td>
                    <td className="px-5 py-4">
                      {pendingCount > 0 ? (
                        <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-bold text-amber-700">
                          {pendingCount} Pending Review
                        </span>
                      ) : approvedCount > 0 ? (
                        <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700">
                          Classroom Active
                        </span>
                      ) : (
                        <span className="text-xs text-slate-400">No active courses</span>
                      )}
                    </td>
                    <td className="px-5 py-4 text-right">
                      <ErpActionMenu
                        items={[
                          {
                            label: "View Student Profile & History",
                            onClick: () => setSelectedUser(u),
                          },
                        ]}
                      />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
