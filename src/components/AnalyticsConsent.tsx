"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { privacyPath } from "@/config/site";
import { GA_CONSENT_STORAGE_KEY } from "@/config/analytics";

function isAnalyticsCookie(name: string) {
  return name === "_ga" || name.startsWith("_ga_") || name === "_gid" || name.startsWith("_gat") || name.startsWith("_gac_");
}

function clearAccessibleAnalyticsCookies() {
  const cookies = document.cookie.split(";").map((cookie) => cookie.trim()).filter(Boolean);
  const cookieNames = cookies.map((cookie) => cookie.slice(0, cookie.indexOf("=")).trim()).filter(isAnalyticsCookie);
  const hostname = window.location.hostname;
  const domains = [hostname];
  if (hostname === "haku-hostel.com" || hostname.endsWith(".haku-hostel.com")) domains.push(".haku-hostel.com");

  for (const name of cookieNames) {
    for (const path of ["/", window.location.pathname]) {
      document.cookie = `${name}=; Max-Age=0; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=${path}; SameSite=Lax`;
      for (const domain of domains) {
        document.cookie = `${name}=; Max-Age=0; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=${path}; domain=${domain}; SameSite=Lax`;
      }
    }
  }
}

export function AnalyticsConsent({ locale }: { locale: "es" | "en" }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    try {
      const savedChoice = localStorage.getItem(GA_CONSENT_STORAGE_KEY);
      setVisible(savedChoice !== "granted" && savedChoice !== "denied");
    } catch {
      setVisible(true);
    }
    const open = () => setVisible(true);
    window.addEventListener("haku:privacy-open", open);
    return () => window.removeEventListener("haku:privacy-open", open);
  }, []);
  if (!visible) return null;
  const es = locale === "es";
  const save = (choice: "granted" | "denied") => {
    try {
      localStorage.setItem(GA_CONSENT_STORAGE_KEY, choice);
    } catch {}
    if (choice === "denied") clearAccessibleAnalyticsCookies();
    window.dispatchEvent(new CustomEvent("haku:consent-change", { detail: { choice } }));
    setVisible(false);
  };
  return <aside className="analytics-consent" aria-labelledby="analytics-consent-title" aria-describedby="analytics-consent-copy">
    <div className="analytics-consent-copy">
      <strong id="analytics-consent-title">{es ? "Privacidad y cookies" : "Privacy and cookies"}</strong>
      <p id="analytics-consent-copy">{es ? "Cuando se active, Google Analytics 4 usará cookies de análisis con tu permiso para medir visitas e interacciones en HAKU." : "Once activated, Google Analytics 4 will use analytics cookies with your consent to measure visits and interactions at HAKU."}</p>
      <Link className="analytics-consent-policy" href={privacyPath(locale)}>{es ? "Leer la política de privacidad" : "Read the privacy policy"}</Link>
    </div>
    <div className="analytics-consent-actions">
      <button type="button" className="button button-outline" onClick={() => save("denied")}>{es ? "Rechazar" : "Reject"}</button>
      <button type="button" className="button button-blue" onClick={() => save("granted")}>{es ? "Aceptar" : "Accept"}</button>
    </div>
  </aside>;
}
