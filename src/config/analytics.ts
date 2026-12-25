export const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? "";
export const GA_OFFICIAL_ORIGIN = "https://haku-hostel.com";
// Phase 2 will replace this deny-all gate with the persisted consent decision.
export const GA_CONSENT_GRANTED = false;

type Gtag = (...args: unknown[]) => void;
type AnalyticsWindow = Window & { dataLayer?: unknown[]; gtag?: Gtag };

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

type BookingEvent = "booking_modal_open" | "booking_engine_open" | "booking_external_click";

export function trackBookingInteraction(_name: BookingEvent) {
  // Custom events will be connected after the consent phase is implemented.
}
