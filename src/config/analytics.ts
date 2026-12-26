export const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? "";
export const GA_OFFICIAL_ORIGIN = "https://haku-hostel.com";
// Keep real GA collection disabled until the final activation is approved.
export const GA_CONSENT_GRANTED = false;

type Gtag = (...args: unknown[]) => void;
type AnalyticsWindow = Window & { dataLayer?: unknown[]; gtag?: Gtag };

export type HakuAnalyticsEvent =
  | "booking_click"
  | "booking_widget_open"
  | "booking_external_click"
  | "whatsapp_click"
  | "room_view"
  | "room_click"
  | "language_change"
  | "directions_click"
  | "instagram_click";

export type HakuAnalyticsParameters = Partial<{
  button_location: string;
  room_type: "shared" | "private";
  target_language: "es" | "en";
}>;

function hasAnalyticsConsent(target: Window) {
  try {
    return target.localStorage.getItem("haku_analytics_consent") === "granted";
  } catch {
    return false;
  }
}

export function mayLoadGoogleAnalytics(origin: string, consentGranted: boolean, measurementId = GA_MEASUREMENT_ID) {
  return origin === GA_OFFICIAL_ORIGIN && consentGranted && /^G-[A-Z0-9]+$/.test(measurementId);
}

export function initializeGoogleAnalytics(target: Window = window) {
  if (!mayLoadGoogleAnalytics(target.location.origin, GA_CONSENT_GRANTED)) return false;
  const browser = target as AnalyticsWindow;
  if (browser.gtag) return false;
  browser.dataLayer = browser.dataLayer ?? [];
  browser.gtag = (...args) => browser.dataLayer?.push(args);
  const script = target.document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
  script.dataset.hakuGa4 = "true";
  target.document.head.append(script);
  browser.gtag("js", new Date());
  browser.gtag("config", GA_MEASUREMENT_ID, {
    send_page_view: false,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });
  return true;
}

export function sendPageView(pathname: string, target: Window = window) {
  if (!mayLoadGoogleAnalytics(target.location.origin, GA_CONSENT_GRANTED)) return false;
  const browser = target as AnalyticsWindow;
  if (!browser.gtag) return false;
  browser.gtag("event", "page_view", {
    page_title: target.document.title,
    page_path: pathname,
  });
  return true;
}

export function trackAnalyticsEvent(name: HakuAnalyticsEvent, parameters: HakuAnalyticsParameters = {}, target: Window = window) {
  if (!hasAnalyticsConsent(target)) return false;

  const path = target.location.pathname;
  const firstSegment = path.split("/")[1];
  const eventParameters = {
    page_language: firstSegment === "es" || firstSegment === "en" ? firstSegment : "en",
    source_page: path,
    ...parameters,
  };

  // This local event is the isolated validation surface. It never transmits data.
  target.dispatchEvent(new CustomEvent("haku:analytics-event", { detail: { name, parameters: eventParameters } }));

  if (mayLoadGoogleAnalytics(target.location.origin, GA_CONSENT_GRANTED)) {
    const browser = target as AnalyticsWindow;
    if (browser.gtag) browser.gtag("event", name, eventParameters);
  }
  return true;
}
