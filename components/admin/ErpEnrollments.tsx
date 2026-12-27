"use client";

import React, { useState } from "react";
import {
  useAcademy,
  type EnrollmentRequest,
  type EnrollmentStatus,
} from "@/context/AcademyContext";
import { CheckIcon, SearchIcon } from "@/components/Icons";
import { ErpActionMenu } from "./ErpActionMenu";

export function ErpEnrollments() {
  const { courses, enrollments, updateEnrollmentStatus } = useAcademy();
  const [filter, setFilter] = useState<"all" | EnrollmentStatus>("all");
  const [query, setQuery] = useState("");
  const [detailItem, setDetailItem] = useState<EnrollmentRequest | null>(null);

  const filtered = enrollments.filter((enr) => {
    const matchesStatus = filter === "all" || enr.status === filter;
    const q = query.trim().toLowerCase();
    const matchesSearch =
      !q ||
      enr.studentName.toLowerCase().includes(q) ||
      enr.email.toLowerCase().includes(q) ||
      enr.phone.toLowerCase().includes(q) ||
      enr.utrNumber.toLowerCase().includes(q) ||
      enr.id.toLowerCase().includes(q);
    return matchesStatus && matchesSearch;
  });

  const getCourseNames = (courseIds: string[]) =>
    courseIds.map((id) => courses.find((c) => c.id === id)?.title ?? id);

  const handleExportCsv = () => {
    const header = "ID,Student,Email,Phone,Amount,UTR,Status,CreatedAt\n";
    const rows = filtered
      .map(
        (e) =>
          `"${e.id}","${e.studentName}","${e.email}","${e.phone}","${e.totalAmountLabel}","${e.utrNumber}","${e.status}","${e.createdAt}"`
      )
      .join("\n");
    const blob = new Blob([header + rows], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `techit-enrollments-${Date.now()}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  if (detailItem) {
    const current = enrollments.find((e) => e.id === detailItem.id) ?? detailItem;
    return (
      <div className="space-y-6 animate-fade-in">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => setDetailItem(null)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            ← Back to Enrollments Queue
          </button>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => void updateEnrollmentStatus(current.id, "approved")}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
            >
              <CheckIcon className="w-4 h-4" />
              Approve Classroom Access
            </button>
            <button
              type="button"
              onClick={() => void updateEnrollmentStatus(current.id, "rejected")}
              className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-2 text-xs font-semibold text-rose-700 hover:bg-rose-100"
            >
              Reject
            </button>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-6">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <span className="font-mono text-xs font-bold text-blue-600">{current.id}</span>
                  <h2 className="mt-1 text-xl font-bold text-slate-900">{current.studentName}</h2>
                </div>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-bold capitalize ${
                    current.status === "approved"
                      ? "bg-emerald-50 text-emerald-700"
                      : current.status === "rejected"
                      ? "bg-rose-50 text-rose-700"
                      : "bg-amber-50 text-amber-700"
                  }`}
                >
                  {current.status}
                </span>
              </div>

              <dl className="mt-5 grid gap-4 sm:grid-cols-2 text-sm">
                <div>
                  <dt className="text-xs text-slate-500">Email Address</dt>
                  <dd className="mt-0.5 font-semibold text-slate-900">{current.email}</dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">Phone / WhatsApp</dt>
                  <dd className="mt-0.5 font-semibold text-slate-900">{current.phone}</dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">Experience Level</dt>
                  <dd className="mt-0.5 font-semibold text-slate-900">{current.experienceLevel}</dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">Submitted At</dt>
                  <dd className="mt-0.5 font-semibold text-slate-900">{current.createdAt}</dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">Amount Paid</dt>
                  <dd className="mt-0.5 text-base font-extrabold text-slate-900">
                    {current.totalAmountLabel}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">UPI / UTR Reference</dt>
                  <dd className="mt-0.5 font-mono font-bold text-blue-700">{current.utrNumber}</dd>
                </div>
              </dl>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700">
                Enrolled Courses ({current.courseIds.length})
              </h3>
              <ul className="mt-3 space-y-2">
                {getCourseNames(current.courseIds).map((title) => (
                  <li
                    key={title}
                    className="rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm font-semibold text-slate-900"
                  >
                    {title}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700">
                Payment Scanner Screenshot
              </h3>
              {current.screenshotDataUrl ? (
                <div className="mt-4 overflow-hidden rounded-xl border border-slate-200 bg-slate-50 p-2">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={current.screenshotDataUrl}
                    alt="Uploaded payment scanner proof"
                    className="max-h-[480px] w-full rounded-lg object-contain"
                  />
                </div>
              ) : (
                <div className="mt-4 rounded-xl border border-dashed border-slate-200 p-10 text-center text-sm text-slate-500">
                  No screenshot attached.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {(["all", "pending", "approved", "rejected"] as const).map((tab) => {
            const count =
              tab === "all"
                ? enrollments.length
                : enrollments.filter((e) => e.status === tab).length;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold capitalize transition-all ${
                  filter === tab
                    ? "bg-slate-900 text-white"
                    : "border border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                <span>{tab}</span>
                <span
                  className={`rounded-full px-1.5 py-0.2 text-[10px] ${
                    filter === tab ? "bg-white/20 text-white" : "bg-slate-200 text-slate-700"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative w-full sm:w-64">
            <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search student, UTR, ID..."
              className="w-full rounded-lg border border-slate-200 bg-slate-50/60 py-1.5 pl-9 pr-3 text-xs text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none"
            />
          </div>
          <button
            type="button"
            onClick={handleExportCsv}
            className="rounded-lg border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            Export CSV
          </button>
        </div>
      </div>

      <div className="overflow-visible rounded-2xl border border-slate-200 bg-white shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50/80 text-[11px] font-bold uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-5 py-3.5">Enrollment ID</th>
                <th className="px-5 py-3.5">Student Details</th>
                <th className="px-5 py-3.5">Courses</th>
                <th className="px-5 py-3.5">Payment &amp; UTR</th>
                <th className="px-5 py-3.5">Scanner</th>
                <th className="px-5 py-3.5">Status</th>
                <th className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-14 text-center text-sm text-slate-500">
                    No enrollment records match the current filter.
                  </td>
                </tr>
              ) : (
                filtered.map((enr) => {
                  const courseNames = getCourseNames(enr.courseIds);
                  return (
                    <tr key={enr.id} className="transition-colors hover:bg-slate-50/70">
                      <td className="px-5 py-4 align-top">
                        <div className="font-mono text-xs font-bold text-slate-800">{enr.id}</div>
                        <div className="mt-0.5 text-[11px] text-slate-400">{enr.createdAt}</div>
                      </td>

                      <td className="px-5 py-4 align-top">
                        <div className="font-semibold text-slate-900">{enr.studentName}</div>
                        <div className="text-xs text-slate-500">{enr.email}</div>
                        <div className="text-[11px] text-slate-400">{enr.phone}</div>
                      </td>

                      <td className="px-5 py-4 align-top max-w-[220px]">
                        <div className="text-xs font-semibold text-blue-700 line-clamp-2">
                          {courseNames.join(", ")}
                        </div>
                        <div className="mt-0.5 text-[11px] text-slate-400">
                          {enr.courseIds.length}{" "}
                          {enr.courseIds.length === 1 ? "course" : "courses"}
                        </div>
                      </td>

                      <td className="px-5 py-4 align-top">
                        <div className="font-bold text-slate-900">{enr.totalAmountLabel}</div>
                        <div className="mt-0.5 font-mono text-[11px] text-slate-500">
                          UTR: {enr.utrNumber}
                        </div>
                      </td>

                      <td className="px-5 py-4 align-top">
                        {enr.screenshotDataUrl ? (
                          <button
                            type="button"
                            onClick={() => setDetailItem(enr)}
                            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 p-1 pr-2.5 text-[11px] font-semibold text-slate-700 hover:border-blue-300"
                          >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={enr.screenshotDataUrl}
                              alt="Scanner proof"
                              className="h-8 w-8 rounded object-cover"
                            />
                            <span>Open Page</span>
                          </button>
                        ) : (
                          <span className="text-xs text-slate-400">—</span>
                        )}
                      </td>

                      <td className="px-5 py-4 align-top">
                        <span
                          className={`inline-flex rounded-full px-2.5 py-1 text-[11px] font-bold capitalize ${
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

                      <td className="px-5 py-4 align-top text-right">
                        <ErpActionMenu
                          items={[
                            {
                              label: "View Student Details",
                              onClick: () => setDetailItem(enr),
                            },
                            {
                              label: "Approve Classroom Access",
                              tone: "success",
                              onClick: () => void updateEnrollmentStatus(enr.id, "approved"),
                            },
                            {
                              label: "Mark Pending",
                              onClick: () => void updateEnrollmentStatus(enr.id, "pending"),
                            },
                            {
                              label: "Reject Enrollment",
                              tone: "danger",
                              onClick: () => void updateEnrollmentStatus(enr.id, "rejected"),
                            },
                          ]}
                        />
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
