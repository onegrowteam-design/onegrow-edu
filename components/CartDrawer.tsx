"use client";

import React, { useState } from "react";
import { useAcademy } from "@/context/AcademyContext";
import { formatPrice } from "@/lib/currency";
import { CheckIcon, CloseIcon, ShieldCheckIcon, UploadIcon } from "./Icons";
import { PaymentQrBox } from "./PaymentQrBox";

export function CartDrawer() {
  const {
    isCartOpen,
    setIsCartOpen,
    currency,
    courses,
    settings,
    cartIds,
    toggleCart,
    user,
    setIsLoginOpen,
    submitEnrollment,
  } = useAcademy();

  const [promoInput, setPromoInput] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState("");

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [experienceLevel, setExperienceLevel] = useState("Working Professional (1–3 yrs)");
  const [utrNumber, setUtrNumber] = useState("");
  const [screenshotDataUrl, setScreenshotDataUrl] = useState("");
  const [screenshotName, setScreenshotName] = useState("");
  const [formError, setFormError] = useState("");
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  if (!isCartOpen) return null;

  const effectiveName = fullName || user?.name || "";
  const effectiveEmail = email || user?.email || "";

  const items = courses.filter((c) => cartIds.includes(c.id));
  const subtotalInr = items.reduce((sum, c) => sum + c.priceInr, 0);
  const subtotalUsd = items.reduce((sum, c) => sum + c.priceUsd, 0);
  const discountRate = promoApplied ? settings.promoDiscountPercent / 100 : 0;
  const totalInr = Math.round(subtotalInr * (1 - discountRate));
  const totalUsd = Math.round(subtotalUsd * (1 - discountRate));
  const totalLabel = formatPrice(totalInr, totalUsd, currency);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (promoInput.trim().toUpperCase() === settings.promoCode.toUpperCase()) {
      setPromoApplied(true);
      setPromoError("");
    } else {
      setPromoApplied(false);
      setPromoError(`Invalid code. Try ${settings.promoCode} for ${settings.promoDiscountPercent}% off.`);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFormError("");
    setScreenshotName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setScreenshotDataUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!screenshotDataUrl) {
      setFormError("Please upload your payment scanner screenshot before submitting.");
      return;
    }
    const created = await submitEnrollment({
      studentName: effectiveName.trim(),
      email: effectiveEmail.trim(),
      phone: phone.trim(),
      experienceLevel,
      courseIds: items.map((c) => c.id),
      totalAmountLabel: totalLabel,
      totalAmountInr: totalInr,
      utrNumber: utrNumber.trim(),
      screenshotDataUrl,
      screenshotName,
    });
    setSubmittedId(created.id);
    setUtrNumber("");
    setScreenshotDataUrl("");
    setScreenshotName("");
    setFormError("");
  };

  const resetAndClose = () => {
    setSubmittedId(null);
    setIsCartOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs">
      <div
        className="flex max-h-[92vh] w-full max-w-xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl animate-fade-in"
        role="dialog"
        aria-modal="true"
        aria-label="Course Enrollment & Payment Modal"
      >
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <div>
            <h3 className="text-lg font-bold text-slate-900">Complete Course Enrollment</h3>
            <p className="text-xs text-slate-500">
              {items.length} {items.length === 1 ? "program" : "programs"} selected • Instant Admin
              verification
            </p>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
            aria-label="Close enrollment modal"
          >
            <CloseIcon className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {submittedId ? (
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-6 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-600 text-white">
                <CheckIcon className="w-6 h-6" />
              </div>
              <h4 className="mt-4 text-lg font-bold text-slate-900">
                Enrollment Request Sent ({submittedId})
              </h4>
              <p className="mt-2 text-sm text-slate-600">
                Your payment screenshot has been sent to Admin for verification. As soon as Admin
                approves your request, the <span className="font-semibold">Classroom</span> tab
                will unlock automatically in your navigation bar!
              </p>

              <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="flex-1 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-600"
                >
                  Got It, Continue Browsing
                </button>
              </div>
            </div>
          ) : items.length === 0 ? (
            <div className="py-12 text-center">
              <p className="text-base font-semibold text-slate-900">No course selected</p>
              <p className="mt-1 text-sm text-slate-500">
                Select a course and click Enroll Now to begin.
              </p>
            </div>
          ) : (
            <div className="space-y-5">
              {!user && (
                <div className="flex items-center justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50/70 px-4 py-3 text-xs text-amber-900">
                  <span>Sign in so your enrollment links directly to your Classroom account.</span>
                  <button
                    type="button"
                    onClick={() => setIsLoginOpen(true)}
                    className="shrink-0 rounded-lg bg-amber-900 px-3 py-1.5 font-semibold text-white hover:bg-amber-800"
                  >
                    Sign In
                  </button>
                </div>
              )}

              <ul className="divide-y divide-slate-200 rounded-xl border border-slate-200 px-4">
                {items.map((course) => (
                  <li key={course.id} className="flex items-start justify-between gap-4 py-3">
                    <div>
                      <div className="text-sm font-bold text-slate-900">{course.title}</div>
                      <div className="mt-0.5 text-xs text-slate-500">
                        {course.format} • {course.duration}
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleCart(course.id)}
                        className="mt-1 text-xs font-medium text-rose-600 hover:underline"
                      >
                        Remove
                      </button>
                    </div>
                    <div className="text-sm font-bold text-slate-900">
                      {formatPrice(course.priceInr, course.priceUsd, currency)}
                    </div>
                  </li>
                ))}
              </ul>

              <form onSubmit={handleApplyPromo} className="space-y-1.5">
                <label className="block text-xs font-semibold text-slate-700">
                  Promo Code (Use <span className="font-mono text-blue-600">TECHIT20</span> for 20% off)
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="Enter promo code"
                    className="flex-1 rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-blue-500 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-100"
                  >
                    Apply
                  </button>
                </div>
                {promoApplied && (
                  <p className="text-xs font-semibold text-emerald-600">
                    TECHIT20 applied — 20% discount unlocked!
                  </p>
                )}
                {promoError && <p className="text-xs text-rose-600">{promoError}</p>}
              </form>

              <PaymentQrBox amountLabel={totalLabel} />

              <form onSubmit={handleCheckout} className="space-y-3 border-t border-slate-200 pt-4">
                <h4 className="text-sm font-bold text-slate-900">
                  Learner Enrollment &amp; Payment Verification
                </h4>

                <div className="grid gap-3 sm:grid-cols-2">
                  <input
                    type="text"
                    required
                    value={effectiveName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Full Name"
                    className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm focus:border-blue-500 focus:outline-none"
                  />
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="WhatsApp / Phone"
                    className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm focus:border-blue-500 focus:outline-none"
                  />
                </div>

                <input
                  type="email"
                  required
                  value={effectiveEmail}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email Address (for Classroom access)"
                  className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm focus:border-blue-500 focus:outline-none"
                />

                <select
                  value={experienceLevel}
                  onChange={(e) => setExperienceLevel(e.target.value)}
                  aria-label="Experience Level"
                  className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-700 focus:border-blue-500 focus:outline-none"
                >
                  <option>Student / Fresher</option>
                  <option>Working Professional (1–3 yrs)</option>
                  <option>Senior Engineer (4+ yrs)</option>
                  <option>Career Switcher</option>
                </select>

                <input
                  type="text"
                  required
                  value={utrNumber}
                  onChange={(e) => setUtrNumber(e.target.value)}
                  placeholder="UPI Transaction / UTR Reference Number"
                  className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm focus:border-blue-500 focus:outline-none"
                />

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                    Upload Payment Scanner Screenshot *
                  </label>
                  <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-slate-50/70 px-4 py-4 text-center transition-colors hover:border-blue-400 hover:bg-blue-50/30">
                    <UploadIcon className="h-6 w-6 text-blue-600" />
                    <span className="mt-1.5 text-xs font-semibold text-slate-800">
                      {screenshotName ? screenshotName : "Click to upload payment screenshot (PNG/JPG)"}
                    </span>
                    <span className="mt-0.5 text-[11px] text-slate-500">
                      Admin will verify this screenshot to unlock Classroom
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="sr-only"
                    />
                  </label>

                  {screenshotDataUrl && (
                    <div className="mt-2.5 flex items-center justify-between rounded-lg border border-slate-200 bg-white p-2">
                      <div className="flex items-center gap-2.5">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={screenshotDataUrl}
                          alt="Uploaded payment screenshot preview"
                          className="h-12 w-12 rounded-md border border-slate-200 object-cover"
                        />
                        <span className="text-xs font-medium text-emerald-700">
                          Screenshot attached
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setScreenshotDataUrl("");
                          setScreenshotName("");
                        }}
                        className="text-xs font-semibold text-rose-600 hover:underline"
                      >
                        Remove
                      </button>
                    </div>
                  )}
                </div>

                {formError && (
                  <p className="rounded-lg bg-rose-50 px-3 py-2 text-xs font-medium text-rose-600">
                    {formError}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full rounded-xl bg-blue-600 py-3 text-sm font-semibold text-white shadow-sm hover:bg-blue-700"
                >
                  Submit Enrollment • {totalLabel}
                </button>
                <div className="flex items-center justify-center gap-1.5 text-xs text-slate-500">
                  <ShieldCheckIcon className="w-4 h-4 text-emerald-600" />
                  <span>7-day money-back guarantee • Admin verifies within minutes</span>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
