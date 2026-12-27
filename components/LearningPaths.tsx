"use client";

import React from "react";
import { LEARNING_PATHS } from "@/data/courses";
import { ArrowRightIcon } from "./Icons";

interface LearningPathsProps {
  onEnrollPath: (courseIds: string[]) => void;
}

export function LearningPaths({ onEnrollPath }: LearningPathsProps) {
  return (
    <section id="paths" className="border-t border-slate-200/80 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
            Structured Roadmaps
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Role-Based Career Tracks
          </h2>
          <p className="mt-2 text-base text-slate-600">
            Combine complementary courses into a guided roadmap built for high-growth IT roles.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {LEARNING_PATHS.map((path, idx) => (
            <div
              key={path.id}
              className="flex flex-col rounded-2xl border border-slate-200 bg-slate-50/50 p-6 transition-all hover:border-blue-200 hover:bg-white hover:shadow-lg hover:shadow-slate-200/50"
            >
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="rounded-full bg-blue-50 px-3 py-1 text-blue-700">
                  Track 0{idx + 1} • {path.duration}
                </span>
                <span className="text-slate-500">{path.coursesCount} Courses</span>
              </div>

              <h3 className="mt-4 text-xl font-bold text-slate-900">{path.title}</h3>
              <p className="mt-1 text-xs font-semibold text-slate-500">
                Target Role: {path.role}
              </p>

              <p className="mt-3 text-sm leading-relaxed text-slate-600">{path.description}</p>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {path.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              <div className="mt-auto pt-6">
                <div className="mb-4 flex items-center justify-between rounded-xl border border-slate-200/80 bg-white px-3.5 py-2.5 text-xs">
                  <span className="text-slate-500">Typical Compensation</span>
                  <span className="font-bold text-slate-900">{path.salaryRange}</span>
                </div>

                <button
                  type="button"
                  onClick={() => onEnrollPath(path.courseIds)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-900 bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-600 hover:border-blue-600"
                >
                  Enroll Track Bundle
                  <ArrowRightIcon className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
