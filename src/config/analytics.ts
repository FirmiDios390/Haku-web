export const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? "";
export const GA_OFFICIAL_ORIGIN = "https://haku-hostel.com";
export const GA_CONSENT_STORAGE_KEY = "haku_analytics_consent";
// GA4 is enabled only for the official origin and only after the stored analytics consent is granted.
export const GA_COLLECTION_ENABLED = true;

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

function setGoogleAnalyticsDisabled(target: Window, disabled: boolean) {
  if (!/^G-[A-Z0-9]+$/.test(GA_MEASUREMENT_ID)) return;
  const analyticsWindow = target as Window & Record<string, unknown>;
  analyticsWindow[`ga-disable-${GA_MEASUREMENT_ID}`] = disabled;
}

export function hasAnalyticsConsent(target: Window = window) {
  try {
    return target.localStorage.getItem(GA_CONSENT_STORAGE_KEY) === "granted";
  } catch {
    return false;
  }
}

export function mayLoadGoogleAnalytics(origin: string, consentGranted: boolean, measurementId = GA_MEASUREMENT_ID) {
  return GA_COLLECTION_ENABLED && origin === GA_OFFICIAL_ORIGIN && consentGranted && /^G-[A-Z0-9]+$/.test(measurementId);
}

export function initializeGoogleAnalytics(target: Window = window) {
  if (!mayLoadGoogleAnalytics(target.location.origin, hasAnalyticsConsent(target))) return false;
  setGoogleAnalyticsDisabled(target, false);
  const browser = target as AnalyticsWindow;
  if (browser.gtag) return false;
  browser.dataLayer = browser.dataLayer ?? [];
  // Google Tag expects each queued command in the Arguments-object shape used by
  // its documented gtag() stub. A rest-parameter array lets gtag.js load but
  // does not dispatch configured GA4 events to the collection endpoint.
  browser.gtag = function gtag() {
    browser.dataLayer?.push(arguments);
  };
  browser.gtag("consent", "default", {
    analytics_storage: "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
  browser.gtag("consent", "update", {
    analytics_storage: "granted",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
  browser.gtag("js", new Date());
  browser.gtag("config", GA_MEASUREMENT_ID, {
    send_page_view: false,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });
  const script = target.document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
  script.dataset.hakuGa4 = "true";
  target.document.head.append(script);
  return true;
}

export function sendPageView(pathname: string, target: Window = window) {
  if (!mayLoadGoogleAnalytics(target.location.origin, hasAnalyticsConsent(target))) return false;
  const browser = target as AnalyticsWindow;
  if (!browser.gtag) return false;
  browser.gtag("event", "page_view", {
    page_title: target.document.title,
    page_path: pathname,
  });
  return true;
}

export function syncGoogleAnalyticsConsent(target: Window = window) {
  const browser = target as AnalyticsWindow;
  const granted = hasAnalyticsConsent(target);

  if (!granted) {
    setGoogleAnalyticsDisabled(target, true);
    if (browser.gtag) {
      browser.gtag("consent", "update", {
        analytics_storage: "denied",
        ad_storage: "denied",
        ad_user_data: "denied",
        ad_personalization: "denied",
      });
    }
    return false;
  }

  if (!mayLoadGoogleAnalytics(target.location.origin, true)) return false;
  setGoogleAnalyticsDisabled(target, false);
  const initialized = initializeGoogleAnalytics(target);
  if (!initialized && browser.gtag) {
    browser.gtag("consent", "update", {
      analytics_storage: "granted",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
    });
  }
  return Boolean(browser.gtag);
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

  if (mayLoadGoogleAnalytics(target.location.origin, true)) {
    const browser = target as AnalyticsWindow;
    if (!browser.gtag) initializeGoogleAnalytics(target);
    if (browser.gtag) browser.gtag("event", name, eventParameters);
  }
  return true;
}
