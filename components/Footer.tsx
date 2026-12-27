"use client";

import React, { useState } from "react";
import { useAcademy } from "@/context/AcademyContext";
import { BrandLogo } from "./Icons";

export function Footer() {
  const { settings } = useAcademy();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="border-t border-slate-200 bg-white py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
              <BrandLogo className="w-7 h-7" />
              <span className="text-lg font-bold text-slate-900">
                TechIT<span className="text-blue-600">.</span> Academy
              </span>
            </div>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-600">
              Practical, production-focused IT courses in Cloud, DevOps, Full-Stack Engineering, AI,
              and Cybersecurity.
            </p>
          </div>

          <div className="md:col-span-3 space-y-2.5 text-sm">
            <div className="font-bold text-slate-900">Explore</div>
            <ul className="space-y-2 text-slate-600">
              <li>
                <a href="#courses" className="hover:text-blue-600">
                  All Courses
                </a>
              </li>
              <li>
                <a href="#paths" className="hover:text-blue-600">
                  Career Tracks
                </a>
              </li>
              <li>
                <a href="#features" className="hover:text-blue-600">
                  Cloud Labs
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-blue-600">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <div className="text-sm font-bold text-slate-900">
              Weekly Engineering & Cohort Updates
            </div>
            <p className="mt-1 text-xs text-slate-500">
              Get free system design notes and early-bird cohort discounts.
            </p>
            {subscribed ? (
              <p className="mt-3 rounded-lg bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-700">
                Subscribed! Check your inbox for our free System Design checklist.
              </p>
            ) : (
              <form onSubmit={handleSubscribe} className="mt-3 flex gap-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@domain.com"
                  className="flex-1 rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
                />
                <button
                  type="submit"
                  className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-600"
                >
                  Join
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-6 text-xs text-slate-500">
          <span>© {new Date().getFullYear()} {settings.brandName}. All rights reserved.</span>
          <span>Built for modern IT learners • {settings.supportEmail}</span>
        </div>
      </div>
    </footer>
  );
}
