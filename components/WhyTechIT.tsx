import React from "react";

const FEATURES = [
  {
    tag: "01 • Cloud Sandboxes",
    title: "Zero-Setup Browser Labs",
    description:
      "Practice Kubernetes, Terraform, Linux, and security labs in isolated cloud sandboxes without burning your own AWS bill.",
  },
  {
    tag: "02 • Code Reviews",
    title: "Senior Engineer PR Feedback",
    description:
      "Every capstone project is reviewed by working staff/principal engineers for architecture, security, and scalability.",
  },
  {
    tag: "03 • Live Cohorts",
    title: "Weekend Live + Lifetime Recordings",
    description:
      "Join interactive weekend sessions for live debugging and Q&A, backed by 4K recordings updated every quarter.",
  },
  {
    tag: "04 • Interview Prep",
    title: "Mock Interviews & Resume Audits",
    description:
      "Get 1-on-1 system design mocks, GitHub portfolio polish, and referral-ready project writeups.",
  },
  {
    tag: "05 • Credentials",
    title: "Verifiable Skill Certificates",
    description:
      "Earn cryptographic completion certificates linked directly to your deployed capstone repositories.",
  },
  {
    tag: "06 • Community",
    title: "Active Engineering Network",
    description:
      "Collaborate with 18,400+ developers, SREs, and AI engineers in dedicated Discord channels and study jams.",
  },
];

export function WhyTechIT() {
  return (
    <section id="features" className="border-t border-slate-200/80 bg-slate-50/60 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
            The TechIT Advantage
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Built Like a Real Engineering Team
          </h2>
          <p className="mt-2 text-base text-slate-600">
            No passive slide-reading. You learn by shipping, breaking, debugging, and scaling real systems.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feat) => (
            <div
              key={feat.title}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-all hover:border-slate-300 hover:shadow-md"
            >
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
                {feat.tag}
              </span>
              <h3 className="mt-2.5 text-lg font-bold text-slate-900">{feat.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{feat.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
