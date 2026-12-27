"use client";

import React, { useMemo, useState } from "react";
import { type Course, type CourseCategory, type CourseLevel } from "@/data/courses";
import { useAcademy } from "@/context/AcademyContext";
import { discountPercent, formatPrice, type Currency } from "@/lib/currency";
import { ClockIcon, SearchIcon, StarIcon } from "./Icons";

interface CourseCatalogProps {
  currency: Currency;
  onEnrollCourse: (courseId: string) => void;
  onSelectCourse: (course: Course) => void;
}

const CATEGORIES: Array<"All" | CourseCategory> = [
  "All",
  "Cloud & DevOps",
  "Full-Stack",
  "AI & ML",
  "Cybersecurity",
  "Data Engineering",
];

const LEVELS: Array<"All" | CourseLevel> = ["All", "Beginner", "Intermediate", "Advanced"];

type SortOption = "popular" | "rating" | "price-asc" | "price-desc";

export function CourseCatalog({
  currency,
  onEnrollCourse,
  onSelectCourse,
}: CourseCatalogProps) {
  const { courses } = useAcademy();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<"All" | CourseCategory>("All");
  const [level, setLevel] = useState<"All" | CourseLevel>("All");
  const [sortBy, setSortBy] = useState<SortOption>("popular");

  const filteredCourses = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = courses.filter((course) => {
      const matchesCategory = category === "All" || course.category === category;
      const matchesLevel = level === "All" || course.level === level;
      const matchesQuery =
        !q ||
        course.title.toLowerCase().includes(q) ||
        course.subtitle.toLowerCase().includes(q) ||
        course.techStack.some((t) => t.toLowerCase().includes(q));
      return matchesCategory && matchesLevel && matchesQuery;
    });

    return [...list].sort((a, b) => {
      if (sortBy === "rating") return b.rating - a.rating;
      if (sortBy === "price-asc") return a.priceInr - b.priceInr;
      if (sortBy === "price-desc") return b.priceInr - a.priceInr;
      return b.studentsCount - a.studentsCount;
    });
  }, [courses, search, category, level, sortBy]);

  return (
    <section id="courses" className="bg-slate-50/60 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
              Course Marketplace
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Industry-Ready IT Training Programs
            </h2>
            <p className="mt-2 max-w-2xl text-base text-slate-600">
              Hands-on cohorts and self-paced masterclasses designed by senior engineers.
            </p>
          </div>

          <div className="relative w-full md:w-80">
            <SearchIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search Kubernetes, Next.js, AI..."
              className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            />
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition-all ${
                  category === cat
                    ? "bg-slate-900 text-white shadow-xs"
                    : "border border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <select
              value={level}
              onChange={(e) => setLevel(e.target.value as "All" | CourseLevel)}
              aria-label="Filter by level"
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 focus:border-blue-500 focus:outline-none"
            >
              {LEVELS.map((lvl) => (
                <option key={lvl} value={lvl}>
                  {lvl === "All" ? "All Levels" : lvl}
                </option>
              ))}
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              aria-label="Sort courses"
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 focus:border-blue-500 focus:outline-none"
            >
              <option value="popular">Most Popular</option>
              <option value="rating">Highest Rated</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {filteredCourses.length === 0 ? (
          <div className="mt-12 rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
            <p className="text-base font-semibold text-slate-900">No matching courses found</p>
            <p className="mt-1 text-sm text-slate-500">
              Try clearing your search or switching category filters.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setCategory("All");
                setLevel("All");
              }}
              className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {filteredCourses.map((course) => {
              const off = discountPercent(course.priceInr, course.originalPriceInr);

              return (
                <article
                  key={course.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-lg hover:shadow-slate-200/60"
                >
                  <div className={`relative h-36 bg-gradient-to-br ${course.accentColor} p-5 text-white`}>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-md bg-white/20 px-2.5 py-1 text-xs font-semibold backdrop-blur-xs">
                        {course.category}
                      </span>
                      {course.badge && (
                        <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-bold text-slate-900 shadow-xs">
                          {course.badge}
                        </span>
                      )}
                    </div>
                    <div className="mt-6 flex items-center justify-between text-xs font-medium text-white/90">
                      <span>{course.format}</span>
                      <span>{course.level}</span>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center justify-between text-xs text-slate-500">
                      <span className="inline-flex items-center gap-1 font-semibold text-slate-900">
                        <StarIcon className="w-3.5 h-3.5 text-amber-400" />
                        {course.rating}
                        <span className="font-normal text-slate-500">
                          ({course.reviewsCount.toLocaleString()})
                        </span>
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <ClockIcon className="w-3.5 h-3.5 text-slate-400" />
                        {course.duration} • {course.lessonsCount} lessons
                      </span>
                    </div>

                    <h3 className="mt-3 text-lg font-bold leading-snug text-slate-900 group-hover:text-blue-600 transition-colors">
                      <button
                        type="button"
                        onClick={() => onSelectCourse(course)}
                        className="text-left focus:outline-none"
                      >
                        {course.title}
                      </button>
                    </h3>

                    <p className="mt-2 line-clamp-2 text-sm text-slate-600">
                      {course.subtitle}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {course.techStack.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-slate-700"
                        >
                          {tech}
                        </span>
                      ))}
                      {course.techStack.length > 4 && (
                        <span className="rounded-md px-1.5 py-0.5 text-[11px] font-medium text-slate-400">
                          +{course.techStack.length - 4}
                        </span>
                      )}
                    </div>

                    <div className="mt-5 border-t border-slate-100 pt-4 text-xs text-slate-500">
                      By <span className="font-semibold text-slate-800">{course.instructor.name}</span>{" "}
                      • {course.instructor.experience}
                    </div>

                    <div className="mt-auto pt-5 flex items-center justify-between gap-3">
                      <div>
                        <div className="flex items-baseline gap-2">
                          <span className="text-xl font-extrabold text-slate-900">
                            {formatPrice(course.priceInr, course.priceUsd, currency)}
                          </span>
                          <span className="text-xs text-slate-400 line-through">
                            {formatPrice(course.originalPriceInr, course.originalPriceUsd, currency)}
                          </span>
                        </div>
                        {off > 0 && (
                          <span className="text-[11px] font-semibold text-emerald-600">
                            Save {off}% today
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onSelectCourse(course)}
                          className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50"
                        >
                          Syllabus
                        </button>
                        <button
                          type="button"
                          onClick={() => onEnrollCourse(course.id)}
                          className="inline-flex items-center gap-1 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white shadow-xs transition-all hover:bg-blue-700"
                        >
                          Enroll Now
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
