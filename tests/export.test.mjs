import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFile, stat } from "node:fs/promises";
import { test } from "node:test";
import { languageEntryPaths, localeRedirect } from "../hosting/locale.mjs";

const out = new URL("../out/", import.meta.url);
const read = (name) => readFile(new URL(name, out), "utf8");
const siteOrigin = new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").origin;
const expectedRobots = process.env.NEXT_PUBLIC_SITE_URL ? /name="robots" content="index, follow"/ : /name="robots" content="noindex, follow"/;
const pages = [
  ["es", "es", "es", "en"],
  ["en", "en", "es", "en"],
  ["es/habitaciones", "es", "es/habitaciones", "en/rooms"],
  ["en/rooms", "en", "es/habitaciones", "en/rooms"],
];
const expectedMetadata = {
  es: {
    title: "HAKU HOSTEL Lima | Hostel en Miraflores",
    description: "Hostel en Miraflores, Lima, a una cuadra del Malecón. Conoce dormitorios compartidos, habitaciones privadas y espacios comunes de HAKU HOSTEL.",
  },
  en: {
    title: "HAKU HOSTEL Lima | Hostel in Miraflores",
    description: "Stay at HAKU HOSTEL in Miraflores, Lima, one block from the Costa Verde boardwalk. Explore shared dorms, private rooms and common spaces.",
  },
  "es/habitaciones": {
    title: "Habitaciones en Miraflores | HAKU HOSTEL Lima",
    description: "Dormitorios compartidos y habitaciones privadas en HAKU HOSTEL, Miraflores, Lima. Consulta disponibilidad y detalles en nuestro sistema de reservas.",
  },
  "en/rooms": {
    title: "Dorms & Private Rooms in Miraflores | HAKU HOSTEL",
    description: "Explore shared dorms and private rooms at HAKU HOSTEL in Miraflores, Lima. Check current room details and availability in our booking system.",
  },
};

test("locale redirects are temporary, same-origin, validated and never shared-cached", () => {
  const cases = [
    ["/", {}, "/en"],
    ["/", { "accept-language": "en-US,en;q=0.9" }, "/en"],
    ["/lima?utm_source=demo", { cookie: "other=1; haku_locale=es", "accept-language": "en" }, "/es?utm_source=demo"],
    ["/lima/", { cookie: "haku_locale=en" }, "/en"],
    ["/?next=https://example.invalid", { cookie: "haku_locale=//example.invalid", "accept-language": "enochian" }, "/en?next=https://example.invalid"],
    ["/", { cookie: "haku_locale=%65n", "accept-language": "es-PE" }, "/es"],
  ];
  for (const [path, headers, expected] of cases) {
    const response = localeRedirect(new Request(`https://example.test${path}`, { headers }));
    assert.equal(response.status, 307);
    assert.equal(response.headers.get("location"), expected);
    assert.equal(response.headers.get("cache-control"), "private, no-store");
    assert.equal(response.headers.get("vary"), "Cookie, Accept-Language");
    assert.equal(response.headers.get("x-frame-options"), "DENY");
  }
  for (const path of ["/es", "/en", "/es/habitaciones", "/en/rooms", "/_next/image", "/robots.txt", "/otro"]) {
    assert.equal(localeRedirect(new Request(`https://example.test${path}`)).status, 404);
  }
  assert.equal(localeRedirect(new Request("https://branch.project.pages.dev/")).headers.get("x-robots-tag"), "noindex");
});

test("locale negotiation respects browser priorities and explicit preferences", () => {
  const cases = [
    ...["es-PE", "es-ES", "es-MX"].map((language) => [language, "/es"]),
    ...["en-US", "en-GB", "fr-FR", "de-DE", "pt-BR", "it-IT", "ja-JP", ""].map((language) => [language, "/en"]),
    ["es;q=0.2, en;q=0.9", "/en"],
    ["en;q=0.2, es-MX;q=0.9", "/es"],
    ["fr-FR, es;q=0.9", "/en"],
    ["es;q=0, fr;q=0.1", "/en"],
    ["es;q=0", "/en"],
    ["es;q=0.8, en;q=0.8", "/es"],
    ["en;q=0.8, es;q=0.8", "/en"],
    ["es;q=2, en;q=0.3", "/en"],
    ["*;q=0.9, es;q=0.5", "/en"],
    ["es-PE", "/en", "haku_locale=en"],
    ["en-GB", "/es", "theme=light; haku_locale=es"],
    ["es-PE", "/es", "haku_locale=invalid"],
  ];
  for (const [language, expected, cookie] of cases) {
    const headers = new Headers();
    if (language) headers.set("Accept-Language", language);
    if (cookie) headers.set("Cookie", cookie);
    const response = localeRedirect(new Request("https://example.test/", { headers }));
    assert.equal(response.headers.get("location"), expected, `${language} / ${cookie ?? "no preference"}`);
    assert.equal(response.headers.has("set-cookie"), false);
  }
});

test("Pages invokes Functions only for the language entries, which have static fallbacks", async () => {
  const routes = JSON.parse(await read("_routes.json"));
  assert.deepEqual(routes, { version: 1, include: languageEntryPaths, exclude: [] });
  for (const file of ["index.html", "lima.html"]) {
    const html = await read(file);
    assert.match(html, /<a[^>]+href="\/es"/);
    assert.match(html, /<a[^>]+href="\/en"/);
    assert.match(html, /name="robots" content="noindex, follow"/);
  }
  const notFound = await read("404.html");
  assert.ok((await stat(new URL("404.html", out))).isFile());
  assert.match(notFound, /Esta página no está disponible\./);
  assert.match(notFound, /Page not found\./);
  assert.match(notFound, /href="\/es"[^>]*hrefLang="es"/i);
  assert.match(notFound, /href="\/en"[^>]*hrefLang="en"/i);
  assert.match(notFound, /name="robots" content="noindex, follow"/);
});

test("metadata, server HTML, images and CSP in the four canonical pages", async () => {
  const headers = await read("_headers");
  const csp = headers.split("\n").find((line) => line.includes("Content-Security-Policy-Report-Only"));
  assert.ok(csp && csp.length <= 2000);
  assert.match(csp, /frame-src https:\/\/banana-hotels\.com https:\/\/www\.google\.com/);
  assert.match(csp, /script-src[^;]*https:\/\/www\.googletagmanager\.com/);
  assert.match(csp, /connect-src[^;]*https:\/\/\*\.google-analytics\.com/);
  assert.match(csp, /img-src[^;]*https:\/\/www\.googletagmanager\.com/);
  assert.doesNotMatch(csp, /script-src[^;]*unsafe/);
  assert.match(headers, /X-Frame-Options: DENY/);
  assert.match(headers, /X-Content-Type-Options: nosniff/);
  assert.match(headers, /https:\/\/:version\.:project\.pages\.dev\/\*\n\s+X-Robots-Tag: noindex/);
  for (const [path, locale, es, en] of pages) {
    const html = await read(`${path}.html`);
    assert.ok(html.includes(`<title>${expectedMetadata[path].title.replaceAll("&", "&amp;")}</title>`), `${path} title`);
    assert.ok(html.includes(`name="description" content="${expectedMetadata[path].description}"`), `${path} description`);
    assert.match(html, expectedRobots);
    assert.match(html, new RegExp(`<html lang="${locale}"`));
    const canonical = html.match(/rel="canonical" href="([^"]+)"/)?.[1];
    assert.ok(canonical);
    assert.equal(new URL(canonical).origin, siteOrigin);
    assert.equal(new URL(canonical).pathname, `/${path}`);
    assert.match(html, new RegExp(`hrefLang="es" href="[^"]+/${es}"`, "i"));
    assert.match(html, new RegExp(`hrefLang="en" href="[^"]+/${en}"`, "i"));
    assert.match(html, new RegExp(`hrefLang="x-default" href="[^"]+/${en}"`, "i"));
    assert.match(html, /property="og:title"/);
    assert.match(html, /property="og:locale"/);
    assert.equal([...html.matchAll(/id="main-content"/g)].length, 1);
    assert.match(html, /href="https:\/\/banana-hotels\.com\/booking-engine\/haku-hostel"/);
    assert.doesNotMatch(html, /src="\/_next\/image/);
    const imagePaths = new Set([...html.matchAll(/\/_photos\/([\w-]+\.webp)/g)].map(([, file]) => file));
    assert.ok(imagePaths.size > 0);
    for (const file of imagePaths) assert.ok((await stat(new URL(`_photos/${file}`, out))).size > 0);
    assert.match(html, /srcSet="\/_photos\/[^"]+ \d+w/i);
    const jsonLdMatch = html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/);
    assert.ok(jsonLdMatch, `${path} JSON-LD exists`);
    const schema = JSON.parse(jsonLdMatch[1]);
    assert.equal(schema["@context"], "https://schema.org");
    assert.ok(Array.isArray(schema["@graph"]));
    const hostel = schema["@graph"].find((entity) => entity["@type"] === "Hostel");
    const website = schema["@graph"].find((entity) => entity["@type"] === "WebSite");
    const webPage = schema["@graph"].find((entity) => entity["@type"] === "WebPage");
    assert.ok(hostel && website && webPage, `${path} graph entities`);
    const expectedHostelId = new URL("/#hostel", siteOrigin).href;
    const expectedWebsiteId = new URL("/#website", siteOrigin).href;
    const expectedPageUrl = new URL(`/${path}`, siteOrigin).href;
    assert.equal(hostel["@id"], expectedHostelId);
    assert.equal(hostel.url, new URL("/", siteOrigin).href);
    assert.equal(website["@id"], expectedWebsiteId);
    assert.equal(website.url, new URL("/", siteOrigin).href);
    assert.equal(website.name, "HAKU HOSTEL");
    assert.equal(website.alternateName, "HAKU");
    assert.equal(website.publisher["@id"], expectedHostelId);
    assert.equal(webPage["@id"], `${expectedPageUrl}#webpage`);
    assert.equal(webPage.url, expectedPageUrl);
    assert.equal(webPage.name, expectedMetadata[path].title);
    assert.equal(webPage.description, expectedMetadata[path].description);
    assert.equal(webPage.inLanguage, locale);
    assert.equal(webPage.isPartOf["@id"], expectedWebsiteId);
    assert.equal(webPage.about["@id"], expectedHostelId);
    assert.equal(path === locale ? webPage.mainEntity?.["@id"] : webPage.mainEntity, path === locale ? expectedHostelId : undefined);

    assert.equal(hostel.name, "HAKU HOSTEL");
    assert.deepEqual(hostel.address, {
      "@type": "PostalAddress",
      streetAddress: "C. Comandante Juan G. Moore 304",
      addressLocality: "Miraflores",
      addressRegion: "Lima",
      postalCode: "15074",
      addressCountry: "PE",
    });
    assert.deepEqual(hostel.geo, { "@type": "GeoCoordinates", latitude: -12.1204657, longitude: -77.0418517 });
    assert.equal(hostel.hasMap.startsWith("https://www.google.com/maps/"), true);
    assert.equal(new URL(hostel.hasMap).protocol, "https:");
    assert.equal(hostel.telephone, "+51 970 695 403");
    assert.equal(hostel.checkinTime, "14:00:00");
    assert.equal(hostel.checkoutTime, "11:00:00");
    assert.equal(hostel.petsAllowed, false);
    assert.ok(hostel.sameAs.every((url) => new URL(url).protocol === "https:"));
    assert.ok(hostel.image.length >= 3);
    assert.ok(hostel.image.every((url) => new URL(url).origin === siteOrigin));
    assert.equal(new URL(hostel.logo).origin, siteOrigin);
    assert.ok(hostel.amenityFeature.length >= 5);
    assert.ok(hostel.amenityFeature.every((feature) => feature["@type"] === "LocationFeatureSpecification" && feature.value === true));
    assert.doesNotMatch(JSON.stringify(hostel.amenityFeature), /high.?speed/i);
    assert.deepEqual(hostel.sameAs, ["https://www.hostelworld.com/hostels/p/331100/haku-hostel/"]);

    const forbiddenSchemaProperties = new Set([
      "aggregateRating", "review", "offers", "availability", "price", "priceRange", "award", "taxID", "vatID",
      "paymentAccepted", "acceptedPaymentMethod",
    ]);
    const schemaPropertyNames = (value) => value && typeof value === "object"
      ? [...Object.keys(value), ...Object.values(value).flatMap(schemaPropertyNames)]
      : [];
    for (const property of schemaPropertyNames(schema)) assert.equal(forbiddenSchemaProperties.has(property), false, `${path} excludes ${property}`);

    if (path === "en") assert.match(html, /Football shirts on display at HAKU Hostel Lima/);
    for (const [, attributes, script] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)) {
      if (!/\bsrc\s*=/i.test(attributes) && script) {
        const hash = createHash("sha256").update(script).digest("base64");
        assert.ok(csp.includes(`'sha256-${hash}'`));
      }
    }
  }
});

test("the bilingual privacy policy is statically exported with reciprocal SEO metadata and no Analytics tag", async () => {
  const privacyPages = [
    ["es/privacy", "es", "Política de privacidad | HAKU HOSTEL", "Privacy policy | HAKU HOSTEL"],
    ["en/privacy", "en", "Política de privacidad | HAKU HOSTEL", "Privacy policy | HAKU HOSTEL"],
  ];
  for (const [path, locale, esTitle, enTitle] of privacyPages) {
    const html = await read(`${path}.html`);
    const title = locale === "es" ? esTitle : enTitle;
    assert.ok(html.includes(`<title>${title}</title>`), `${path} title`);
    assert.match(html, new RegExp(`<html lang="${locale}"`));
    assert.match(html, expectedRobots);
    assert.ok(html.includes(`rel="canonical" href="${siteOrigin}/${path}"`), `${path} canonical`);
    assert.ok(html.includes(`hrefLang="es" href="${siteOrigin}/es/privacy"`));
    assert.ok(html.includes(`hrefLang="en" href="${siteOrigin}/en/privacy"`));
    assert.ok(html.includes(`hrefLang="x-default" href="${siteOrigin}/en/privacy"`));
    assert.ok(html.includes("SERVICIOS GENERALES MARGARA PERU E.I.R.L."));
    assert.ok(html.includes("20613923498"));
    assert.ok(html.includes("haku.lima304@gmail.com"));
    assert.match(html, /Google Analytics/);
    assert.match(html, /BananaDesk/);
    assert.match(html, /OpenFreeMap/);
    assert.match(html, /Política de privacidad|Privacy policy/);
    assert.doesNotMatch(html, /googletagmanager\.com\/gtag\/js/);
  }
});

test("privacy preferences are available in both localized footers without loading GA4", async () => {
  const spanish = await read("es.html");
  const english = await read("en.html");
  assert.match(spanish, /Preferencias de privacidad/);
  assert.match(english, /Privacy preferences/);
  assert.doesNotMatch(spanish + english, /googletagmanager\.com\/gtag\/js/);
});

test("the nine Analytics events and page views are consent- and production-origin-gated", async () => {
  const analytics = await readFile(new URL("../src/config/analytics.ts", import.meta.url), "utf8");
  assert.match(analytics, /GA_COLLECTION_ENABLED\s*=\s*true/);
  assert.match(analytics, /GA_CONSENT_STORAGE_KEY\s*=\s*"haku_analytics_consent"/);
  assert.match(analytics, /localStorage\.getItem\(GA_CONSENT_STORAGE_KEY\)\s*===\s*"granted"/);
  assert.match(analytics, /origin\s*===\s*GA_OFFICIAL_ORIGIN/);
  assert.match(analytics, /analytics_storage:\s*"denied"/);
  assert.match(analytics, /ga-disable-/);
  assert.match(analytics, /setGoogleAnalyticsDisabled\(target, true\)/);
  assert.match(analytics, /send_page_view:\s*false/);
  const gaComponent = await readFile(new URL("../src/components/GoogleAnalytics.tsx", import.meta.url), "utf8");
  assert.match(gaComponent, /lastPageView/);
  assert.match(gaComponent, /addEventListener\("storage", syncOtherTabConsent\)/);
  for (const event of ["booking_click", "booking_widget_open", "booking_external_click", "whatsapp_click", "room_view", "room_click", "language_change", "directions_click", "instagram_click"]) {
    assert.ok(analytics.includes(`"${event}"`), `${event} is part of the supported event contract`);
  }
  const privacy = await readFile(new URL("../src/i18n/privacyPolicy.ts", import.meta.url), "utf8");
  assert.match(privacy, /se conservan 14 meses/);
  assert.match(privacy, /retained for 14 months/);
});

test("sitemap contains the six localized canonical URLs; robots separates search and training", async () => {
  const sitemap = await read("sitemap.xml");
  const sitemapUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => new URL(url));
  assert.ok(sitemapUrls.every((url) => url.origin === siteOrigin));
  const expectedPaths = [...pages.map(([path]) => `/${path}`), "/es/privacy", "/en/privacy"];
  assert.deepEqual(sitemapUrls.map((url) => url.pathname).sort(), expectedPaths.sort());
  for (const [, entry] of sitemap.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
    const path = new URL(entry.match(/<loc>([^<]+)<\/loc>/)[1]).pathname.slice(1);
    const page = pages.find(([candidate]) => candidate === path);
    const es = page?.[2] ?? (path.endsWith("/privacy") ? "es/privacy" : undefined);
    const en = page?.[3] ?? (path.endsWith("/privacy") ? "en/privacy" : undefined);
    assert.ok(es && en, `${path} sitemap alternates`);
    for (const [lang, alternate] of [["es", es], ["en", en], ["x-default", en]]) {
      assert.ok(entry.includes(`hreflang="${lang}" href="${siteOrigin}/${alternate}"`));
    }
  }
  const robots = await read("robots.txt");
  assert.match(robots, /User-Agent: OAI-SearchBot\s+Allow: \//i);
  assert.match(robots, /User-Agent: GPTBot\s+Disallow: \//i);
  assert.match(robots, /Sitemap: https?:\/\/[^\s]+\/sitemap\.xml/);
});
