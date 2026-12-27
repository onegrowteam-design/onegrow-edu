"use client";

import React, { useState } from "react";
import type { Course } from "@/data/courses";
import { formatPrice, type Currency } from "@/lib/currency";
import { CheckIcon, ChevronDownIcon, ClockIcon, CloseIcon, StarIcon } from "./Icons";

interface CourseDetailModalProps {
  course: Course | null;
  currency: Currency;
  onClose: () => void;
  onEnrollNow: (courseId: string) => void;
}

export function CourseDetailModal({
  course,
  currency,
  onClose,
  onEnrollNow,
}: CourseDetailModalProps) {
  const [openModuleIdx, setOpenModuleIdx] = useState<number>(0);

  if (!course) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="course-modal-title"
    >
      <div className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
        <div className={`bg-gradient-to-r ${course.accentColor} px-6 py-6 text-white sm:px-8`}>
          <button
            type="button"
            onClick={onClose}
            className="absolute right-4 top-4 rounded-lg bg-white/15 p-2 text-white transition-colors hover:bg-white/25"
            aria-label="Close course details"
          >
            <CloseIcon className="w-5 h-5" />
          </button>

          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
            <span className="rounded-md bg-white/20 px-2.5 py-1">{course.category}</span>
            <span className="rounded-md bg-white/20 px-2.5 py-1">{course.level}</span>
            <span className="rounded-md bg-white/20 px-2.5 py-1">{course.format}</span>
          </div>

          <h3 id="course-modal-title" className="mt-3 text-2xl font-bold sm:text-3xl">
            {course.title}
          </h3>
          <p className="mt-2 max-w-2xl text-sm text-white/90">{course.subtitle}</p>

          <div className="mt-4 flex flex-wrap items-center gap-4 text-xs font-medium text-white/95">
            <span className="inline-flex items-center gap-1">
              <StarIcon className="w-4 h-4 text-amber-300" />
              {course.rating} ({course.reviewsCount.toLocaleString()} reviews)
            </span>
            <span>{course.studentsCount.toLocaleString()} learners enrolled</span>
            <span className="inline-flex items-center gap-1">
              <ClockIcon className="w-4 h-4" />
              {course.duration} • {course.projectsCount} production projects
            </span>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6 sm:px-8 space-y-6">
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-slate-900">
              What You Will Master
            </h4>
            <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
              {course.outcomes.map((outcome) => (
                <div
                  key={outcome}
                  className="flex items-start gap-2 rounded-xl border border-slate-100 bg-slate-50/70 p-3 text-sm text-slate-700"
                >
                  <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <span>{outcome}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-slate-900">
              Curriculum & Syllabus
            </h4>
            <div className="mt-3 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
              {course.modules.map((mod, idx) => {
                const isOpen = openModuleIdx === idx;
                return (
                  <div key={mod.title}>
                    <button
                      type="button"
                      onClick={() => setOpenModuleIdx(isOpen ? -1 : idx)}
                      className="flex w-full items-center justify-between px-4 py-3.5 text-left transition-colors hover:bg-slate-50"
                    >
                      <div>
                        <div className="text-sm font-semibold text-slate-900">{mod.title}</div>
                        <div className="text-xs text-slate-500">
                          {mod.duration} • {mod.lessons.length} core modules
                        </div>
                      </div>
                      <ChevronDownIcon
                        className={`h-4 w-4 text-slate-500 transition-transform ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <ul className="space-y-2 border-t border-slate-100 bg-slate-50/60 px-4 py-3 text-sm text-slate-600">
                        {mod.lessons.map((lesson) => (
                          <li key={lesson} className="flex items-center gap-2">
                            <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
                            {lesson}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Lead Instructor
              </div>
              <div className="mt-0.5 text-base font-bold text-slate-900">
                {course.instructor.name}
              </div>
              <div className="text-xs text-slate-600">
                {course.instructor.role} • {course.instructor.experience}
              </div>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {course.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 bg-white px-6 py-4 sm:px-8">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-extrabold text-slate-900">
                {formatPrice(course.priceInr, course.priceUsd, currency)}
              </span>
              <span className="text-sm text-slate-400 line-through">
                {formatPrice(course.originalPriceInr, course.originalPriceUsd, currency)}
              </span>
            </div>
            <div className="text-xs text-slate-500">Includes certificate & lifetime updates</div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => onEnrollNow(course.id)}
              className="rounded-xl bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-700"
            >
              Enroll Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
