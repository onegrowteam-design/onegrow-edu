"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useAcademy } from "@/context/AcademyContext";
import {
  CheckIcon,
  ClockIcon,
  GraduationCapIcon,
  LockIcon,
  PlayCircleIcon,
  ShieldCheckIcon,
} from "@/components/Icons";

type WorkspaceTab = "overview" | "labs" | "live" | "certificate";

export default function ClassroomPage() {
  const {
    user,
    courses,
    setIsLoginOpen,
    enrollments,
    approvedCourseIds,
    completedLessons,
    toggleLessonComplete,
  } = useAcademy();

  const [activeCourseId, setActiveCourseId] = useState<string | null>(null);
  const [selectedLessonKey, setSelectedLessonKey] = useState<string | null>(null);
  const [workspaceTab, setWorkspaceTab] = useState<WorkspaceTab>("overview");

  const userEnrollments = useMemo(() => {
    if (!user) return [];
    return enrollments.filter(
      (e) => e.userId === user.id || e.email.toLowerCase() === user.email.toLowerCase()
    );
  }, [user, enrollments]);

  const approvedCourses = useMemo(
    () => courses.filter((c) => approvedCourseIds.includes(c.id)),
    [courses, approvedCourseIds]
  );

  const currentCourse =
    approvedCourses.find((c) => c.id === activeCourseId) ?? approvedCourses[0] ?? null;

  const flatLessons = useMemo(() => {
    if (!currentCourse) return [];
    const list: Array<{
      key: string;
      moduleTitle: string;
      moduleDuration: string;
      lessonTitle: string;
    }> = [];
    currentCourse.modules.forEach((mod, mIdx) => {
      mod.lessons.forEach((lesson, lIdx) => {
        list.push({
          key: `${currentCourse.id}::${mIdx}::${lIdx}`,
          moduleTitle: mod.title,
          moduleDuration: mod.duration,
          lessonTitle: lesson,
        });
      });
    });
    return list;
  }, [currentCourse]);

  const activeLesson =
    flatLessons.find((l) => l.key === selectedLessonKey) ?? flatLessons[0] ?? null;

  const activeIndex = activeLesson
    ? flatLessons.findIndex((l) => l.key === activeLesson.key)
    : -1;

  const completedInCourse = flatLessons.filter((l) => completedLessons[l.key]).length;
  const courseProgressPct =
    flatLessons.length > 0 ? Math.round((completedInCourse / flatLessons.length) * 100) : 0;

  if (!user) {
    return (
      <main className="flex-1 bg-slate-50/60 py-20">
        <div className="mx-auto max-w-xl px-4 text-center animate-fade-in">
          <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm sm:p-12">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
              <LockIcon className="h-7 w-7" />
            </div>
            <h1 className="mt-5 text-2xl font-bold text-slate-900">
              Sign in to Access Student Dashboard
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Your Classroom unlocks automatically once you enroll in a course and Admin verifies
              your payment screenshot.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => setIsLoginOpen(true)}
                className="rounded-xl bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
              >
                Sign In / Create Account
              </button>
              <Link
                href="/#courses"
                className="rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                Browse Courses
              </Link>
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="flex-1 bg-slate-50/60 py-10 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col gap-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
              Student Learning Dashboard
            </span>
            <h1 className="mt-1 text-2xl font-bold text-slate-900 sm:text-3xl">
              Welcome back, {user.name}
            </h1>
            <p className="mt-1 text-xs text-slate-500">{user.email}</p>
          </div>

          <div className="grid grid-cols-3 gap-3 sm:gap-4">
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-center">
              <div className="text-xl font-extrabold text-slate-900">
                {approvedCourses.length}
              </div>
              <div className="text-[11px] font-medium text-slate-500">Active Courses</div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-center">
              <div className="text-xl font-extrabold text-blue-600">
                {completedInCourse}/{flatLessons.length}
              </div>
              <div className="text-[11px] font-medium text-slate-500">Lessons Done</div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-center">
              <div className="text-xl font-extrabold text-emerald-600">{courseProgressPct}%</div>
              <div className="text-[11px] font-medium text-slate-500">Completion</div>
            </div>
          </div>
        </div>

        {userEnrollments.some((e) => e.status !== "approved") && (
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Recent Enrollment Requests
            </h2>
            <div className="mt-3 grid gap-3 md:grid-cols-2">
              {userEnrollments
                .filter((e) => e.status !== "approved")
                .map((enr) => {
                  const titles = enr.courseIds
                    .map((id) => courses.find((c) => c.id === id)?.title ?? id)
                    .join(", ");
                  return (
                    <div
                      key={enr.id}
                      className="flex items-start justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/60 p-4"
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs font-bold text-slate-500">
                            {enr.id}
                          </span>
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold capitalize ${
                              enr.status === "rejected"
                                ? "bg-rose-50 text-rose-700"
                                : "bg-amber-50 text-amber-700"
                            }`}
                          >
                            {enr.status === "pending"
                              ? "Awaiting Admin Approval"
                              : "Rejected"}
                          </span>
                        </div>
                        <div className="mt-1 text-sm font-semibold text-slate-900">{titles}</div>
                        <div className="mt-0.5 text-xs text-slate-500">
                          UTR: <span className="font-mono">{enr.utrNumber}</span> •{" "}
                          {enr.totalAmountLabel}
                        </div>
                      </div>
                    </div>
                  );
                })}
            </div>
          </div>
        )}

        {approvedCourses.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center shadow-xs">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <GraduationCapIcon className="h-6 w-6" />
            </div>
            <h2 className="mt-4 text-xl font-bold text-slate-900">
              Classroom Access Pending
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
              {userEnrollments.some((e) => e.status === "pending")
                ? "Your payment screenshot is under review by Admin. Once approved, your courses and labs will unlock here."
                : "Enroll in any IT course and upload your payment screenshot to unlock your Student Dashboard."}
            </p>
            <div className="mt-6">
              <Link
                href="/#courses"
                className="inline-flex rounded-xl bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
              >
                Explore Courses
              </Link>
            </div>
          </div>
        ) : (
          currentCourse && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                  {approvedCourses.map((course) => (
                    <button
                      key={course.id}
                      type="button"
                      onClick={() => {
                        setActiveCourseId(course.id);
                        setSelectedLessonKey(null);
                      }}
                      className={`rounded-xl px-4 py-2 text-sm font-semibold transition-all ${
                        currentCourse.id === course.id
                          ? "bg-slate-900 text-white shadow-xs"
                          : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      {course.title}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-36 overflow-hidden rounded-full bg-slate-200 h-2">
                    <div
                      className="h-full bg-emerald-500 transition-all duration-300"
                      style={{ width: `${courseProgressPct}%` }}
                    />
                  </div>
                  <span className="text-xs font-bold text-slate-700">
                    {courseProgressPct}% Complete
                  </span>
                </div>
              </div>

              <div className="grid gap-6 lg:grid-cols-12">
                <div className="lg:col-span-8 space-y-5">
                  <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
                    <div
                      className={`bg-gradient-to-br ${currentCourse.accentColor} p-6 text-white sm:p-8`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="rounded-md bg-white/20 px-2.5 py-1 text-xs font-semibold">
                          {activeLesson?.moduleTitle}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs text-white/90">
                          <ClockIcon className="w-3.5 h-3.5" />
                          {activeLesson?.moduleDuration}
                        </span>
                      </div>

                      <h2 className="mt-3 text-2xl font-bold sm:text-3xl">
                        {activeLesson?.lessonTitle}
                      </h2>
                      <p className="mt-2 text-sm text-white/90">
                        Mentor: {currentCourse.instructor.name} • {currentCourse.instructor.role}
                      </p>

                      <div className="mt-6 flex flex-wrap items-center gap-3">
                        <span className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2 text-xs font-bold text-slate-900 shadow-xs">
                          <PlayCircleIcon className="h-4 w-4 text-blue-600" />
                          HD Lesson Player Ready
                        </span>

                        {activeLesson && (
                          <button
                            type="button"
                            onClick={() => toggleLessonComplete(activeLesson.key)}
                            className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition-colors ${
                              completedLessons[activeLesson.key]
                                ? "bg-emerald-500 text-white"
                                : "bg-white/20 text-white hover:bg-white/30"
                            }`}
                          >
                            <CheckIcon className="h-4 w-4" />
                            {completedLessons[activeLesson.key]
                              ? "Lesson Completed"
                              : "Mark Complete"}
                          </button>
                        )}

                        {activeIndex >= 0 && activeIndex < flatLessons.length - 1 && (
                          <button
                            type="button"
                            onClick={() =>
                              setSelectedLessonKey(flatLessons[activeIndex + 1].key)
                            }
                            className="rounded-xl border border-white/30 bg-white/10 px-4 py-2 text-xs font-bold text-white hover:bg-white/20"
                          >
                            Next Lesson →
                          </button>
                        )}
                      </div>
                    </div>

                    <div className="border-b border-slate-200 bg-slate-50/70 px-6 flex gap-6 overflow-x-auto">
                      {(
                        [
                          { id: "overview", label: "Overview & Notes" },
                          { id: "labs", label: "Hands-On Lab" },
                          { id: "live", label: "Live Cohort & Mentor" },
                          { id: "certificate", label: "Certificate" },
                        ] as const
                      ).map((t) => (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => setWorkspaceTab(t.id)}
                          className={`border-b-2 py-3.5 text-xs font-bold whitespace-nowrap transition-colors ${
                            workspaceTab === t.id
                              ? "border-blue-600 text-blue-600"
                              : "border-transparent text-slate-500 hover:text-slate-900"
                          }`}
                        >
                          {t.label}
                        </button>
                      ))}
                    </div>

                    <div className="p-6 space-y-4">
                      {workspaceTab === "overview" && (
                        <>
                          <h3 className="text-base font-bold text-slate-900">
                            Session Summary &amp; Architecture Notes
                          </h3>
                          <p className="text-sm leading-relaxed text-slate-600">
                            In <span className="font-semibold text-slate-900">{activeLesson?.lessonTitle}</span>,
                            you will implement production-grade patterns using{" "}
                            {currentCourse.techStack.slice(0, 3).join(", ")}. Review the
                            architecture checklist and push your milestone commit for mentor
                            feedback.
                          </p>
                          <div className="flex flex-wrap gap-2 pt-1">
                            {currentCourse.techStack.map((tech) => (
                              <span
                                key={tech}
                                className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </>
                      )}

                      {workspaceTab === "labs" && (
                        <div className="space-y-3">
                          <h3 className="text-base font-bold text-slate-900">
                            Cloud Sandbox Assignment
                          </h3>
                          <p className="text-sm text-slate-600">
                            Complete the practical lab for <strong>{activeLesson?.lessonTitle}</strong>{" "}
                            and verify all automated checks pass before moving to the next module.
                          </p>
                          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 font-mono text-xs text-slate-800">
                            git clone https://github.com/techit-academy/{currentCourse.slug}.git
                          </div>
                        </div>
                      )}

                      {workspaceTab === "live" && (
                        <div className="space-y-3">
                          <h3 className="text-base font-bold text-slate-900">
                            Weekend Live Cohort &amp; Office Hours
                          </h3>
                          <p className="text-sm text-slate-600">
                            Live Q&amp;A and debugging sessions with{" "}
                            <strong>{currentCourse.instructor.name}</strong> run every Saturday &amp;
                            Sunday at 8:00 PM IST.
                          </p>
                          <span className="inline-flex items-center gap-2 rounded-lg bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700">
                            <span className="h-2 w-2 rounded-full bg-emerald-500" />
                            Cohort Access Active
                          </span>
                        </div>
                      )}

                      {workspaceTab === "certificate" && (
                        <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
                          <div>
                            <h3 className="text-base font-bold text-slate-900">
                              Verified Completion Certificate
                            </h3>
                            <p className="mt-1 text-sm text-slate-600">
                              {courseProgressPct === 100
                                ? "Congratulations! All lessons are complete and your certificate is unlocked."
                                : `Complete all lessons (${completedInCourse}/${flatLessons.length}) to unlock your verified certificate.`}
                            </p>
                          </div>
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold ${
                              courseProgressPct === 100
                                ? "bg-emerald-600 text-white"
                                : "border border-slate-200 bg-slate-50 text-slate-500"
                            }`}
                          >
                            <ShieldCheckIcon className="w-4 h-4" />
                            {courseProgressPct === 100 ? "Certificate Unlocked" : `${courseProgressPct}% Progress`}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <aside className="lg:col-span-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs h-fit">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900">
                      Curriculum
                    </h3>
                    <span className="text-xs font-semibold text-slate-500">
                      {completedInCourse}/{flatLessons.length} done
                    </span>
                  </div>
                  <div className="mt-4 space-y-4">
                    {currentCourse.modules.map((mod, mIdx) => (
                      <div key={mod.title} className="space-y-1.5">
                        <div className="text-xs font-bold text-slate-800">{mod.title}</div>
                        <ul className="space-y-1">
                          {mod.lessons.map((lesson, lIdx) => {
                            const key = `${currentCourse.id}::${mIdx}::${lIdx}`;
                            const isSelected = activeLesson?.key === key;
                            const isDone = Boolean(completedLessons[key]);
                            return (
                              <li key={key}>
                                <button
                                  type="button"
                                  onClick={() => setSelectedLessonKey(key)}
                                  className={`flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-xs transition-colors ${
                                    isSelected
                                      ? "bg-blue-50 font-semibold text-blue-700"
                                      : "text-slate-600 hover:bg-slate-50"
                                  }`}
                                >
                                  <span className="line-clamp-2">{lesson}</span>
                                  {isDone && (
                                    <CheckIcon className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                                  )}
                                </button>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    ))}
                  </div>
                </aside>
              </div>
            </div>
          )
        )}
      </div>
    </main>
  );
}
