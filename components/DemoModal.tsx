"use client";

import React, { useState } from "react";
import { CheckIcon, CloseIcon } from "./Icons";

interface DemoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function DemoModal({ isOpen, onClose }: DemoModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [track, setTrack] = useState("Cloud & DevOps");
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleClose = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Book Free Career Demo"
    >
      <div className="relative w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-8">
        <button
          type="button"
          onClick={handleClose}
          className="absolute right-4 top-4 rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
          aria-label="Close modal"
        >
          <CloseIcon className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="py-4 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-600 text-white">
              <CheckIcon className="w-6 h-6" />
            </div>
            <h3 className="mt-4 text-xl font-bold text-slate-900">Demo Session Booked!</h3>
            <p className="mt-2 text-sm text-slate-600">
              Thanks <span className="font-semibold">{name}</span>! A senior mentor for{" "}
              <span className="font-semibold">{track}</span> will send a calendar invite to{" "}
              <span className="font-semibold">{email}</span>.
            </p>
            <button
              type="button"
              onClick={handleClose}
              className="mt-6 w-full rounded-xl bg-slate-900 py-2.5 text-sm font-semibold text-white hover:bg-blue-600"
            >
              Done
            </button>
          </div>
        ) : (
          <>
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
              Free 1-on-1 Session
            </span>
            <h3 className="mt-1 text-2xl font-bold text-slate-900">
              Book Your Career Roadmap Demo
            </h3>
            <p className="mt-1.5 text-sm text-slate-600">
              Get a personalized learning plan, syllabus walkthrough, and live lab preview.
            </p>

            <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">Full Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Rajat Singh"
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Target Career Track
                </label>
                <select
                  value={track}
                  onChange={(e) => setTrack(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm focus:border-blue-500 focus:outline-none"
                >
                  <option>Cloud & DevOps</option>
                  <option>Full-Stack Next.js</option>
                  <option>Applied AI & LLMs</option>
                  <option>Cybersecurity</option>
                  <option>Data Engineering</option>
                </select>
              </div>

              <button
                type="submit"
                className="mt-2 w-full rounded-xl bg-blue-600 py-3 text-sm font-semibold text-white shadow-sm hover:bg-blue-700"
              >
                Schedule Free Demo
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
