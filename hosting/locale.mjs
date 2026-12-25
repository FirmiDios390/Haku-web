import { isPagesHostname, reportOnlyPolicy, securityHeaders } from "./security.mjs";
import { localeFromLanguage, savedLocale } from "./language-preference.mjs";

export const languageEntryPaths = ["/", "/lima", "/lima/"];

export function preferredLocale(headers) {
  const saved = savedLocale(headers.get("cookie") ?? "");
  if (saved) return saved;

  let preferred = "";
  let highestQuality = 0;
  for (const entry of (headers.get("accept-language") ?? "").split(",")) {
    const match = entry.trim().match(/^(\*|[a-z]{1,8}(?:-[a-z0-9]{1,8})*)(?:\s*;\s*q=(0(?:\.\d{0,3})?|1(?:\.0{0,3})?))?$/i);
    if (!match) continue;
    const quality = Number(match[2] ?? "1");
    // Ignore q=0 and keep the header order for equal priorities.
    if (quality <= highestQuality) continue;
    preferred = match[1];
    highestQuality = quality;
  }
  return localeFromLanguage(preferred);
}

export function localeRedirect(request) {
  const url = new URL(request.url);
  if (!languageEntryPaths.includes(url.pathname)) {
    return new Response(null, { status: 404, headers: securityHeaders });
  }
  // Only predefined paths become destinations. The query is retained for attribution.
  const location = `/${preferredLocale(request.headers)}${url.search}`;
  const headers = new Headers({
    ...securityHeaders,
    "Content-Security-Policy-Report-Only": reportOnlyPolicy(),
    "Cache-Control": "private, no-store",
    Vary: "Cookie, Accept-Language",
    Location: location,
  });
  if (isPagesHostname(url.hostname)) headers.set("X-Robots-Tag", "noindex");
  return new Response(null, { status: 307, headers });
}
