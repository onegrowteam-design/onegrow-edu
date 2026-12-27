"use client";

import React, { useState } from "react";
import type { Course, CourseCategory, CourseLevel } from "@/data/courses";
import { useAcademy } from "@/context/AcademyContext";
import { SearchIcon, StarIcon } from "@/components/Icons";
import { ErpActionMenu } from "./ErpActionMenu";

const CATEGORIES: CourseCategory[] = [
  "Cloud & DevOps",
  "Full-Stack",
  "AI & ML",
  "Cybersecurity",
  "Data Engineering",
];

const LEVELS: CourseLevel[] = ["Beginner", "Intermediate", "Advanced"];

export function ErpCourses() {
  const { courses, createCourse, updateCourse, deleteCourse } = useAcademy();
  const [query, setQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<"All" | CourseCategory>("All");
  const [editing, setEditing] = useState<Course | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [inspectCourse, setInspectCourse] = useState<Course | null>(null);

  const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [category, setCategory] = useState<CourseCategory>("Cloud & DevOps");
  const [level, setLevel] = useState<CourseLevel>("Intermediate");
  const [duration, setDuration] = useState("12 Weeks");
  const [priceInr, setPriceInr] = useState("6999");
  const [priceUsd, setPriceUsd] = useState("89");
  const [badge, setBadge] = useState("");
  const [techStackText, setTechStackText] = useState("AWS, Docker, Kubernetes");
  const [saving, setSaving] = useState(false);

  const filtered = courses.filter((c) => {
    const matchesCat = categoryFilter === "All" || c.category === categoryFilter;
    const q = query.trim().toLowerCase();
    const matchesQ =
      !q ||
      c.title.toLowerCase().includes(q) ||
      c.category.toLowerCase().includes(q) ||
      c.instructor.name.toLowerCase().includes(q);
    return matchesCat && matchesQ;
  });

  const openCreate = () => {
    setInspectCourse(null);
    setEditing(null);
    setTitle("");
    setSubtitle("");
    setCategory("Cloud & DevOps");
    setLevel("Intermediate");
    setDuration("12 Weeks");
    setPriceInr("6999");
    setPriceUsd("89");
    setBadge("New Cohort");
    setTechStackText("AWS, Docker, Kubernetes");
    setIsCreating(true);
  };

  const openEdit = (course: Course) => {
    setInspectCourse(null);
    setIsCreating(false);
    setEditing(course);
    setTitle(course.title);
    setSubtitle(course.subtitle);
    setCategory(course.category);
    setLevel(course.level);
    setDuration(course.duration);
    setPriceInr(String(course.priceInr));
    setPriceUsd(String(course.priceUsd));
    setBadge(course.badge ?? "");
    setTechStackText(course.techStack.join(", "));
  };

  const closeForm = () => {
    setIsCreating(false);
    setEditing(null);
  };

  const handleDuplicate = async (course: Course) => {
    await createCourse({
      ...course,
      id: undefined,
      slug: undefined,
      title: `${course.title} (Copy)`,
    });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const techStack = techStackText
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    const payload: Partial<Course> = {
      title: title.trim(),
      subtitle: subtitle.trim(),
      category,
      level,
      duration: duration.trim(),
      priceInr: Number(priceInr) || 5999,
      originalPriceInr: Math.round((Number(priceInr) || 5999) * 2),
      priceUsd: Number(priceUsd) || 79,
      originalPriceUsd: Math.round((Number(priceUsd) || 79) * 2),
      badge: badge.trim() || undefined,
      techStack,
    };

    if (editing) {
      await updateCourse(editing.id, payload);
    } else {
      await createCourse(payload);
    }
    setSaving(false);
    closeForm();
  };

  if (inspectCourse) {
    return (
      <div className="space-y-6 animate-fade-in">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => setInspectCourse(null)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            ← Back to Course Manager
          </button>
          <button
            type="button"
            onClick={() => openEdit(inspectCourse)}
            className="rounded-xl bg-slate-900 px-5 py-2 text-xs font-semibold text-white hover:bg-blue-600"
          >
            Edit This Course
          </button>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8 space-y-6">
          <div className="border-b border-slate-100 pb-6">
            <span className="rounded-md bg-blue-50 px-2.5 py-1 text-xs font-bold text-blue-700">
              {inspectCourse.category} • {inspectCourse.level}
            </span>
            <h2 className="mt-3 text-2xl font-bold text-slate-900">{inspectCourse.title}</h2>
            <p className="mt-2 max-w-3xl text-sm text-slate-600">{inspectCourse.subtitle}</p>
          </div>

          <div className="grid gap-4 sm:grid-cols-4 text-sm">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <div className="text-xs text-slate-500">INR Price</div>
              <div className="mt-1 text-lg font-bold text-slate-900">
                ₹{inspectCourse.priceInr.toLocaleString("en-IN")}
              </div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <div className="text-xs text-slate-500">USD Price</div>
              <div className="mt-1 text-lg font-bold text-slate-900">${inspectCourse.priceUsd}</div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <div className="text-xs text-slate-500">Duration</div>
              <div className="mt-1 text-lg font-bold text-slate-900">{inspectCourse.duration}</div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <div className="text-xs text-slate-500">Instructor</div>
              <div className="mt-1 text-sm font-bold text-slate-900">
                {inspectCourse.instructor.name}
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700">
              Curriculum Modules ({inspectCourse.modules.length})
            </h3>
            <div className="mt-3 grid gap-3 md:grid-cols-2">
              {inspectCourse.modules.map((m) => (
                <div
                  key={m.title}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 p-4"
                >
                  <div className="text-sm font-bold text-slate-900">{m.title}</div>
                  <div className="mt-0.5 text-xs text-slate-500">{m.duration}</div>
                  <ul className="mt-2.5 space-y-1 text-xs text-slate-600">
                    {m.lessons.map((l) => (
                      <li key={l}>• {l}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (isCreating || editing) {
    return (
      <div className="space-y-6 animate-fade-in">
        <div>
          <button
            type="button"
            onClick={closeForm}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            ← Back to Course Manager
          </button>
        </div>

        <div className="max-w-3xl rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
          <h2 className="text-xl font-bold text-slate-900">
            {editing ? `Edit Course: ${editing.title}` : "Create New Course"}
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Changes save directly to the backend database and reflect immediately on the website.
          </p>

          <form onSubmit={handleSave} className="mt-6 space-y-4">
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">Course Title</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Course Title"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-blue-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Course Description
              </label>
              <textarea
                rows={3}
                required
                value={subtitle}
                onChange={(e) => setSubtitle(e.target.value)}
                placeholder="Short Course Description"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-blue-500 focus:outline-none"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as CourseCategory)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">Level</label>
                <select
                  value={level}
                  onChange={(e) => setLevel(e.target.value as CourseLevel)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm"
                >
                  {LEVELS.map((l) => (
                    <option key={l} value={l}>
                      {l}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">Price (INR ₹)</label>
                <input
                  type="number"
                  required
                  value={priceInr}
                  onChange={(e) => setPriceInr(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">Price (USD $)</label>
                <input
                  type="number"
                  required
                  value={priceUsd}
                  onChange={(e) => setPriceUsd(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">Duration</label>
                <input
                  type="text"
                  required
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">Badge</label>
                <input
                  type="text"
                  value={badge}
                  onChange={(e) => setBadge(e.target.value)}
                  placeholder="e.g. Bestseller"
                  className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">Tech Stack</label>
                <input
                  type="text"
                  value={techStackText}
                  onChange={(e) => setTechStackText(e.target.value)}
                  placeholder="Comma separated"
                  className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm"
                />
              </div>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                type="submit"
                disabled={saving}
                className="rounded-xl bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
              >
                {saving ? "Saving..." : editing ? "Save Course Changes" : "Publish Course"}
              </button>
              <button
                type="button"
                onClick={closeForm}
                className="rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative w-full sm:w-64">
            <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search courses or instructor..."
              className="w-full rounded-lg border border-slate-200 bg-slate-50/60 py-1.5 pl-9 pr-3 text-xs text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none"
            />
          </div>
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value as "All" | CourseCategory)}
            aria-label="Filter courses by category"
            className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700"
          >
            <option value="All">All Categories</option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <button
          type="button"
          onClick={openCreate}
          className="rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white shadow-sm hover:bg-blue-700"
        >
          + Add New Course
        </button>
      </div>

      <div className="overflow-visible rounded-2xl border border-slate-200 bg-white shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50/80 text-[11px] font-bold uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-5 py-3.5">Course Title &amp; Instructor</th>
                <th className="px-5 py-3.5">Category &amp; Level</th>
                <th className="px-5 py-3.5">Pricing</th>
                <th className="px-5 py-3.5">Duration</th>
                <th className="px-5 py-3.5">Rating &amp; Learners</th>
                <th className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-sm text-slate-500">
                    No courses found.
                  </td>
                </tr>
              ) : (
                filtered.map((course) => (
                  <tr key={course.id} className="transition-colors hover:bg-slate-50/70">
                    <td className="px-5 py-4 align-top max-w-[280px]">
                      <div className="font-bold text-slate-900">{course.title}</div>
                      <div className="mt-0.5 text-xs text-slate-500">
                        {course.instructor.name} • {course.format}
                      </div>
                    </td>

                    <td className="px-5 py-4 align-top">
                      <span className="inline-block rounded-md bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-blue-700">
                        {course.category}
                      </span>
                      <div className="mt-1 text-xs text-slate-500">{course.level}</div>
                    </td>

                    <td className="px-5 py-4 align-top">
                      <div className="font-bold text-slate-900">
                        ₹{course.priceInr.toLocaleString("en-IN")}
                      </div>
                      <div className="text-xs text-slate-500">${course.priceUsd} USD</div>
                    </td>

                    <td className="px-5 py-4 align-top text-xs text-slate-600">
                      <div className="font-semibold text-slate-800">{course.duration}</div>
                      <div>{course.lessonsCount} lessons</div>
                    </td>

                    <td className="px-5 py-4 align-top text-xs">
                      <div className="inline-flex items-center gap-1 font-bold text-slate-900">
                        <StarIcon className="w-3.5 h-3.5 text-amber-400" />
                        {course.rating}
                      </div>
                      <div className="text-slate-500">
                        {course.studentsCount.toLocaleString()} learners
                      </div>
                    </td>

                    <td className="px-5 py-4 align-top text-right">
                      <ErpActionMenu
                        items={[
                          {
                            label: "View Course Details",
                            onClick: () => setInspectCourse(course),
                          },
                          {
                            label: "Edit Course",
                            onClick: () => openEdit(course),
                          },
                          {
                            label: "Duplicate Course",
                            onClick: () => void handleDuplicate(course),
                          },
                          {
                            label: "Delete Course",
                            tone: "danger",
                            onClick: () => void deleteCourse(course.id),
                          },
                        ]}
                      />
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
