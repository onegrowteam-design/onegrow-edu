"use client";

import React, { useState } from "react";
import { useAcademy } from "@/context/AcademyContext";
import { CheckIcon } from "@/components/Icons";

export function ErpSettings() {
  const { settings, updateSettings } = useAcademy();

  const [brandName, setBrandName] = useState(settings.brandName);
  const [announcementText, setAnnouncementText] = useState(settings.announcementText);
  const [upiId, setUpiId] = useState(settings.upiId);
  const [promoCode, setPromoCode] = useState(settings.promoCode);
  const [promoDiscountPercent, setPromoDiscountPercent] = useState(
    String(settings.promoDiscountPercent)
  );
  const [supportEmail, setSupportEmail] = useState(settings.supportEmail);
  const [saved, setSaved] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    await updateSettings({
      brandName: brandName.trim(),
      announcementText: announcementText.trim(),
      upiId: upiId.trim(),
      promoCode: promoCode.trim().toUpperCase(),
      promoDiscountPercent: Number(promoDiscountPercent) || 20,
      supportEmail: supportEmail.trim(),
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="max-w-2xl space-y-6 animate-fade-in">
      <div>
        <h2 className="text-lg font-bold text-slate-900">Website &amp; Payment Settings</h2>
        <p className="text-xs text-slate-500">
          Update the live announcement banner, UPI scanner ID, and promo code across the entire
          website.
        </p>
      </div>

      <form
        onSubmit={handleSave}
        className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
      >
        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-700">Brand Name</label>
          <input
            type="text"
            required
            value={brandName}
            onChange={(e) => setBrandName(e.target.value)}
            className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-blue-500 focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-700">
            Hero Announcement Banner
          </label>
          <input
            type="text"
            required
            value={announcementText}
            onChange={(e) => setAnnouncementText(e.target.value)}
            className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-blue-500 focus:outline-none"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">
              UPI Scanner ID
            </label>
            <input
              type="text"
              required
              value={upiId}
              onChange={(e) => setUpiId(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 font-mono text-sm focus:border-blue-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">
              Support Email
            </label>
            <input
              type="email"
              required
              value={supportEmail}
              onChange={(e) => setSupportEmail(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-blue-500 focus:outline-none"
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">Promo Code</label>
            <input
              type="text"
              required
              value={promoCode}
              onChange={(e) => setPromoCode(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 font-mono text-sm uppercase focus:border-blue-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">
              Discount (%)
            </label>
            <input
              type="number"
              min={1}
              max={90}
              required
              value={promoDiscountPercent}
              onChange={(e) => setPromoDiscountPercent(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-blue-500 focus:outline-none"
            />
          </div>
        </div>

        <div className="flex items-center gap-3 pt-2">
          <button
            type="submit"
            className="rounded-xl bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
          >
            Save Settings
          </button>
          {saved && (
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600">
              <CheckIcon className="w-4 h-4" />
              Saved to backend!
            </span>
          )}
        </div>
      </form>
    </div>
  );
}
