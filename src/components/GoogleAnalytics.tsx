"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { GA_CONSENT_GRANTED, initializeGoogleAnalytics, sendPageView } from "@/config/analytics";

export function GoogleAnalytics() {
  const pathname = usePathname();

  useEffect(() => {
    if (!GA_CONSENT_GRANTED) return;
    initializeGoogleAnalytics();
  }, []);

  useEffect(() => {
    if (!GA_CONSENT_GRANTED) return;
    sendPageView(pathname);
  }, [pathname]);

  return null;
}
