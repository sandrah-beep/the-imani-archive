"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const CONSENT_KEY = "imani-analytics-consent";
const TRACKER_URL = "https://customer-success-dashboard-mu.vercel.app/analytics.js";

export default function AnalyticsConsent() {
  const pathname = usePathname();
  const isAdminPage = pathname === "/admin" || pathname.startsWith("/admin/");
  const [consent, setConsent] = useState<"pending" | "accepted" | "declined">("pending");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(CONSENT_KEY);
      if (saved === "accepted" || saved === "declined") setConsent(saved);
    } catch {
      setConsent("declined");
    }
  }, []);

  function choose(value: "accepted" | "declined") {
    try {
      window.localStorage.setItem(CONSENT_KEY, value);
    } catch {
      value = "declined";
    }
    setConsent(value);
  }

  // Admin pages are private management screens, not customer-facing shopping pages.
  if (isAdminPage) return null;

  return (
    <>
      {consent === "accepted" && (
        <Script src={TRACKER_URL} strategy="afterInteractive" />
      )}
      {consent === "pending" && (
        <aside
          aria-label="Analytics preferences"
          className="fixed inset-x-3 bottom-3 z-[100] mx-auto max-w-xl rounded-2xl border border-stone-200 bg-white p-4 shadow-xl"
        >
          <p className="text-sm font-semibold text-stone-900">Help us improve your shopping experience</p>
          <p className="mt-1 text-xs leading-5 text-stone-600">
            If you agree, we use privacy-conscious analytics to understand which pages are useful.
            We do not collect your name, phone number, email address or payment details through this tracker.
          </p>
          <div className="mt-3 flex flex-wrap justify-end gap-2">
            <button
              type="button"
              onClick={() => choose("declined")}
              className="rounded-full border border-stone-300 px-4 py-2 text-xs font-semibold text-stone-700"
            >
              No thanks
            </button>
            <button
              type="button"
              onClick={() => choose("accepted")}
              className="rounded-full bg-stone-900 px-4 py-2 text-xs font-semibold text-white"
            >
              Allow analytics
            </button>
          </div>
        </aside>
      )}
    </>
  );
}
