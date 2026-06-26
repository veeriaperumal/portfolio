"use client";

import { useEffect } from "react";

/* ──────────────────────────────────────────────────────────────
 * Analytics — lightweight analytics loaded via requestIdleCallback
 *
 * PRD NFR-02.8: Analytics never competes with critical rendering.
 * Uses requestIdleCallback to defer loading until the browser
 * is idle after the initial page render.
 *
 * To activate:
 * 1. Sign up at plausible.io or use Vercel Analytics
 * 2. Set NEXT_PUBLIC_ANALYTICS_ID in .env.local
 * 3. Uncomment the appropriate provider below
 * ────────────────────────────────────────────────────────────── */

export function Analytics() {
  useEffect(() => {
    const analyticsId = process.env.NEXT_PUBLIC_ANALYTICS_ID;

    if (!analyticsId) return;

    const loadAnalytics = () => {
      /* ── Example: Plausible Analytics ── */
      // const script = document.createElement("script");
      // script.defer = true;
      // script.dataset.domain = analyticsId;
      // script.src = "https://plausible.io/js/script.js";
      // document.head.appendChild(script);

      /* ── Example: Vercel Web Analytics ── */
      // Already included via @vercel/analytics import if using:
      // import { Analytics } from "@vercel/analytics/react";
      // <Analytics /> in the layout body
    };

    if ("requestIdleCallback" in window) {
      requestIdleCallback(loadAnalytics, { timeout: 3000 });
    } else {
      setTimeout(loadAnalytics, 3000);
    }
  }, []);

  return null;
}
