"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { GA_CONSENT_STORAGE_KEY, sendPageView, syncGoogleAnalyticsConsent } from "@/config/analytics";

export function GoogleAnalytics() {
  const pathname = usePathname();
  const lastPageView = useRef<string | null>(null);

  useEffect(() => {
    const syncConsentAndPageView = () => {
      syncGoogleAnalyticsConsent();
      if (lastPageView.current !== pathname && sendPageView(pathname)) lastPageView.current = pathname;
    };

    syncConsentAndPageView();
    window.addEventListener("haku:consent-change", syncConsentAndPageView);
    const syncOtherTabConsent = (event: StorageEvent) => {
      if (event.key === GA_CONSENT_STORAGE_KEY || event.key === null) syncConsentAndPageView();
    };
    window.addEventListener("storage", syncOtherTabConsent);
    return () => {
      window.removeEventListener("haku:consent-change", syncConsentAndPageView);
      window.removeEventListener("storage", syncOtherTabConsent);
    };
  }, [pathname]);

  return null;
}
