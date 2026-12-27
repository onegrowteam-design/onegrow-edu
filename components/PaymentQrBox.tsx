"use client";

import React, { useState } from "react";
import { useAcademy } from "@/context/AcademyContext";
import { CheckIcon } from "./Icons";

interface PaymentQrBoxProps {
  amountLabel: string;
}

export function PaymentQrBox({ amountLabel }: PaymentQrBoxProps) {
  const { settings } = useAcademy();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(settings.upiId);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard errors
    }
  };

  return (
    <div className="rounded-xl border border-blue-200/80 bg-blue-50/40 p-4">
      <div className="flex flex-col items-center gap-4 sm:flex-row">
        <div className="shrink-0 rounded-xl border border-slate-200 bg-white p-2.5 shadow-xs">
          <svg
            viewBox="0 0 120 120"
            className="h-24 w-24 text-slate-900"
            aria-label="UPI Payment QR Scanner"
          >
            <rect width="120" height="120" fill="white" />
            <rect x="8" y="8" width="30" height="30" rx="4" fill="none" stroke="currentColor" strokeWidth="6" />
            <rect x="17" y="17" width="12" height="12" rx="2" fill="currentColor" />
            <rect x="82" y="8" width="30" height="30" rx="4" fill="none" stroke="currentColor" strokeWidth="6" />
            <rect x="91" y="17" width="12" height="12" rx="2" fill="currentColor" />
            <rect x="8" y="82" width="30" height="30" rx="4" fill="none" stroke="currentColor" strokeWidth="6" />
            <rect x="17" y="91" width="12" height="12" rx="2" fill="currentColor" />
            <rect x="48" y="10" width="8" height="8" fill="currentColor" />
            <rect x="62" y="10" width="8" height="8" fill="currentColor" />
            <rect x="48" y="24" width="14" height="8" fill="currentColor" />
            <rect x="10" y="48" width="8" height="14" fill="currentColor" />
            <rect x="26" y="48" width="10" height="8" fill="currentColor" />
            <rect x="46" y="46" width="28" height="28" rx="6" fill="#2563EB" />
            <text x="60" y="64" textAnchor="middle" fill="white" fontSize="10" fontWeight="bold">
              PAY
            </text>
            <rect x="82" y="48" width="10" height="10" fill="currentColor" />
            <rect x="98" y="48" width="12" height="8" fill="currentColor" />
            <rect x="84" y="66" width="24" height="8" fill="currentColor" />
            <rect x="48" y="82" width="10" height="10" fill="currentColor" />
            <rect x="64" y="82" width="12" height="12" fill="currentColor" />
            <rect x="48" y="100" width="22" height="10" fill="currentColor" />
            <rect x="82" y="84" width="12" height="10" fill="currentColor" />
            <rect x="100" y="84" width="10" height="26" fill="currentColor" />
            <rect x="82" y="102" width="12" height="8" fill="currentColor" />
          </svg>
        </div>

        <div className="flex-1 text-center sm:text-left">
          <div className="text-xs font-bold uppercase tracking-wider text-blue-700">
            Scan &amp; Pay via UPI / Scanner
          </div>
          <div className="mt-1 text-lg font-extrabold text-slate-900">
            Payable: {amountLabel}
          </div>
          <p className="mt-1 text-xs text-slate-600">
            Scan using GPay, PhonePe, Paytm, or any UPI app, then upload your payment screenshot
            below for Admin verification.
          </p>

          <div className="mt-2.5 flex items-center justify-center gap-2 sm:justify-start">
            <code className="rounded-md border border-slate-200 bg-white px-2.5 py-1 font-mono text-xs font-semibold text-slate-800">
              {settings.upiId}
            </code>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              {copied ? (
                <>
                  <CheckIcon className="w-3.5 h-3.5 text-emerald-600" />
                  Copied
                </>
              ) : (
                "Copy UPI"
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
