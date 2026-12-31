import type { Metadata } from "next";
import { homePath, privacyPath, roomsPath, site, type Locale } from "@/config/site";
import { getHostelInformation } from "@/config/hostelInfo";
import { getDictionary } from "@/i18n/dictionaries";

const configuredOrigin = process.env.NEXT_PUBLIC_SITE_URL;
const siteUrl = new URL(configuredOrigin ?? "http://localhost:3000");
if (configuredOrigin && (
  siteUrl.protocol !== "https:" ||
  siteUrl.pathname !== "/" ||
  siteUrl.username || siteUrl.password || siteUrl.search || siteUrl.hash
)) {
  throw new Error("NEXT_PUBLIC_SITE_URL must be the canonical HTTPS origin without a path.");
}
if (process.env.CF_PAGES === "1" && !configuredOrigin) {
  throw new Error("Set NEXT_PUBLIC_SITE_URL to the canonical HTTPS origin in Cloudflare Pages.");
}

export const siteOrigin = siteUrl.origin;
export const siteIndexable = Boolean(configuredOrigin);
export const canonicalUrl = (path: string) => new URL(path, siteOrigin).href;

export function localizedMetadata(locale: Locale, page: "home" | "rooms", title: string, description: string): Metadata {
  const route = page === "home" ? homePath : roomsPath;
  const canonical = canonicalUrl(route(locale));
  const ogImage = page === "home" ? site.images.entrance : site.images.homePrivateRoom;
  return {
    title,
    description,
    robots: { index: siteIndexable, follow: true },
    alternates: {
      canonical,
      languages: { es: canonicalUrl(route("es")), en: canonicalUrl(route("en")), "x-default": canonicalUrl(route("en")) },
    },
    openGraph: {
      type: "website",
      url: canonical,
      siteName: site.name,
      title,
      description,
      locale: locale === "es" ? "es_PE" : "en_US",
      alternateLocale: locale === "es" ? "en_US" : "es_PE",
      images: [{ url: canonicalUrl(ogImage) }],
    },
  };
}

export function privacyMetadata(locale: Locale): Metadata {
  const title = locale === "es" ? "Política de privacidad | HAKU HOSTEL" : "Privacy policy | HAKU HOSTEL";
  const description = locale === "es"
    ? "Información de privacidad de HAKU HOSTEL: responsable, elección de analítica, servicios externos y derechos sobre datos personales."
    : "HAKU HOSTEL privacy information: controller, analytics choice, external services and personal data rights.";
  const canonical = canonicalUrl(privacyPath(locale));

  return {
    title,
    description,
    robots: { index: siteIndexable, follow: true },
    alternates: {
      canonical,
      languages: {
        es: canonicalUrl(privacyPath("es")),
        en: canonicalUrl(privacyPath("en")),
        "x-default": canonicalUrl(privacyPath("en")),
      },
    },
    openGraph: {
      type: "website",
      url: canonical,
      siteName: site.name,
      title,
      description,
      locale: locale === "es" ? "es_PE" : "en_US",
      alternateLocale: locale === "es" ? "en_US" : "es_PE",
      images: [{ url: canonicalUrl(site.images.entrance) }],
    },
  };
}

type StructuredPage = "home" | "rooms";

const hostelCoordinates = { latitude: -12.1204657, longitude: -77.0418517 } as const;

function schemaTime(value: string) {
  const match = value.match(/^(\d{1,2}):(\d{2})$/);
  return match ? `${match[1].padStart(2, "0")}:${match[2]}:00` : value;
}

function amenityFeatures(locale: Locale) {
  const dictionary = getDictionary(locale);
  const services = getHostelInformation(locale).services;
  const included = services.categories.find((category) => category.id === "included")?.items ?? [];
  const sharedSpaces = services.categories.find((category) => category.id === "spaces")?.items ?? [];
  const breakfast = included.find((item) => item.id === "breakfast");

  return [
    {
      "@type": "LocationFeatureSpecification",
      name: dictionary.trust.breakfast,
      value: true,
      ...(breakfast?.note ? { description: breakfast.note } : {}),
    },
    { "@type": "LocationFeatureSpecification", name: dictionary.trust.wifi, value: true },
    { "@type": "LocationFeatureSpecification", name: dictionary.trust.reception, value: true },
    ...sharedSpaces.map((item) => ({
      "@type": "LocationFeatureSpecification",
      name: item.label,
      value: true,
    })),
  ];
}

export function pageJsonLd(locale: Locale, page: StructuredPage, title: string, description: string) {
  const dictionary = getDictionary(locale);
  const route = page === "home" ? homePath(locale) : roomsPath(locale);
  const pageUrl = canonicalUrl(route);
  const hostelId = canonicalUrl("/#hostel");
  const websiteId = canonicalUrl("/#website");
  const schedule = getHostelInformation("es").stay.schedule;
  const checkIn = schedule.find((item) => item.id === "checkIn")?.value ?? "14:00";
  const checkOut = schedule.find((item) => item.id === "checkOut")?.value ?? "11:00";
  const hostelworldProfile = site.sources.find((source) => source.name === "Hostelworld — HAKU Lima");
  const streetAddress = site.address.split(",")[0];
  const postalCode = site.address.match(/\b\d{5}\b/)?.[0];
  const imageUrls = [site.images.entrance, site.images.homeSharedRoom, site.images.homePrivateRoom].map(canonicalUrl);
  const graph = [
    {
      "@type": "Hostel",
      "@id": hostelId,
      name: site.name,
      url: canonicalUrl("/"),
      description: dictionary.metadata.description,
      image: imageUrls,
      logo: canonicalUrl(site.logo),
      telephone: site.whatsappDisplay,
      address: {
        "@type": "PostalAddress",
        streetAddress,
        addressLocality: "Miraflores",
        addressRegion: "Lima",
        ...(postalCode ? { postalCode } : {}),
        addressCountry: "PE",
      },
      geo: { "@type": "GeoCoordinates", ...hostelCoordinates },
      hasMap: site.googleMapsUrl,
      checkinTime: schemaTime(checkIn),
      checkoutTime: schemaTime(checkOut),
      petsAllowed: false,
      amenityFeature: amenityFeatures(locale),
      ...(hostelworldProfile ? { sameAs: [hostelworldProfile.url] } : {}),
    },
    {
      "@type": "WebSite",
      "@id": websiteId,
      url: canonicalUrl("/"),
      name: site.name,
      alternateName: "HAKU",
      publisher: { "@id": hostelId },
    },
    {
      "@type": "WebPage",
      "@id": canonicalUrl(`${route}#webpage`),
      url: pageUrl,
      name: title,
      description,
      inLanguage: locale,
      isPartOf: { "@id": websiteId },
      about: { "@id": hostelId },
      ...(page === "home" ? { mainEntity: { "@id": hostelId } } : {}),
    },
  ];

  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
}
