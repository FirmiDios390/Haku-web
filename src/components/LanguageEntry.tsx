"use client";

import { useEffect } from "react";
import { homePath, site } from "@/config/site";
import { localeFromLanguage, rememberLocale, savedLocale } from "../../hosting/language-preference.mjs";
import { trackAnalyticsEvent } from "@/config/analytics";

export function LanguageEntry() {
  useEffect(() => {
    const locale = savedLocale(document.cookie)
      ?? localeFromLanguage(navigator.languages?.[0] ?? navigator.language ?? "");

    window.location.replace(`/${locale}${window.location.search}${window.location.hash}`);
  }, []);

  return <main className="section shell">
    <h1>{site.name} Lima</h1>
    <p>Elige tu idioma · <span lang="en">Choose your language</span></p>
    <div className="hero-actions">
      <a className="button button-blue" href={homePath("es")} hrefLang="es" onClick={() => { trackAnalyticsEvent("language_change", { target_language: "es" }); rememberLocale("es"); }}>Español</a>
      <a className="button button-outline" href={homePath("en")} hrefLang="en" lang="en" onClick={() => { trackAnalyticsEvent("language_change", { target_language: "en" }); rememberLocale("en"); }}>English</a>
    </div>
  </main>;
}
