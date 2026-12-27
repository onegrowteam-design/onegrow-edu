"use client";

import React from "react";
import { useAcademy } from "@/context/AcademyContext";
import { ArrowRightIcon, CheckIcon, PlayCircleIcon, SparklesIcon, StarIcon } from "./Icons";

interface HeroSectionProps {
  onOpenDemoModal: () => void;
}

const TRUST_COMPANIES = ["Microsoft", "Amazon", "Atlassian", "Razorpay", "Freshworks", "Cred"];

export function HeroSection({ onOpenDemoModal }: HeroSectionProps) {
  const { settings } = useAcademy();

  return (
    <section className="relative overflow-hidden border-b border-slate-200/80 bg-white">
      <div className="bg-grid-slate pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_40%,transparent_80%)]" />
      <div className="pointer-events-none absolute -top-28 right-0 h-96 w-96 rounded-full bg-blue-50/90 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 pt-16 pb-20 sm:px-6 lg:px-8 lg:pt-24 lg:pb-28">
        <div className="grid items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7 animate-fade-in">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50/70 px-4 py-1.5 text-xs font-semibold text-blue-700">
              <SparklesIcon className="w-3.5 h-3.5" />
              <span>{settings.announcementText}</span>
            </div>

            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.5rem] lg:leading-[1.1]">
              Master Production{" "}
              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                IT & Engineering
              </span>{" "}
              Skills That Get You Hired.
            </h1>

            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-600">
              Learn Cloud, DevOps, Full-Stack Next.js, Applied AI, and Cybersecurity through
              real-world production labs, live mentor code reviews, and job-ready capstone systems.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#courses"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm shadow-blue-600/20 transition-all hover:bg-blue-700 hover:shadow-md"
              >
                Explore Courses
                <ArrowRightIcon className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={onOpenDemoModal}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-semibold text-slate-800 shadow-xs transition-colors hover:border-slate-300 hover:bg-slate-50"
              >
                <PlayCircleIcon className="w-4 h-4 text-blue-600" />
                Book Free 1:1 Career Demo
              </button>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-600">
              <span className="inline-flex items-center gap-1.5">
                <CheckIcon className="w-4 h-4 text-emerald-600" />
                Lifetime Course Access
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckIcon className="w-4 h-4 text-emerald-600" />
                Cloud Sandbox Labs Included
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckIcon className="w-4 h-4 text-emerald-600" />
                7-Day Refund Guarantee
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 animate-float-slow">
            <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-xl shadow-slate-200/60">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-blue-600">
                    Live Learning Workspace
                  </span>
                  <h2 className="mt-0.5 text-base font-bold text-slate-900">
                    Production Engineering Track
                  </h2>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  Enrolling Now
                </span>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5">
                  <div className="text-2xl font-bold text-slate-900">18,400+</div>
                  <div className="mt-0.5 text-xs text-slate-500">Active IT Learners</div>
                </div>
                <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5">
                  <div className="flex items-center gap-1 text-2xl font-bold text-slate-900">
                    4.9
                    <StarIcon className="w-5 h-5 text-amber-400" />
                  </div>
                  <div className="mt-0.5 text-xs text-slate-500">5,300+ Verified Reviews</div>
                </div>
                <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5">
                  <div className="text-2xl font-bold text-slate-900">120+</div>
                  <div className="mt-0.5 text-xs text-slate-500">Real Cloud & Code Labs</div>
                </div>
                <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5">
                  <div className="text-2xl font-bold text-slate-900">94%</div>
                  <div className="mt-0.5 text-xs text-slate-500">Career Transition Rate</div>
                </div>
              </div>

              <div className="mt-5 rounded-xl border border-slate-200/80 bg-slate-50 p-4">
                <div className="flex items-center justify-between text-xs font-medium text-slate-600">
                  <span>Next Live Weekend Cohort</span>
                  <span className="font-semibold text-slate-900">Starts This Saturday</span>
                </div>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {["Kubernetes", "Next.js 16", "AWS", "PyTorch", "Terraform", "PostgreSQL"].map(
                    (tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700"
                      >
                        {tech}
                      </span>
                    )
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 border-t border-slate-100 pt-8">
          <p className="text-center text-xs font-semibold uppercase tracking-widest text-slate-400">
            Our alumni build systems at top engineering teams
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
            {TRUST_COMPANIES.map((company) => (
              <span
                key={company}
                className="text-base font-bold tracking-tight text-slate-400 transition-colors hover:text-slate-600"
              >
                {company}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
