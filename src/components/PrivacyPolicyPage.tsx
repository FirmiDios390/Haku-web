import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { privacyPath, site, type Locale } from "@/config/site";
import { getDictionary } from "@/i18n/dictionaries";
import { getPrivacyPolicyCopy } from "@/i18n/privacyPolicy";

export function PrivacyPolicyPage({ locale }: { locale: Locale }) {
  const copy = getPrivacyPolicyCopy(locale);
  const dictionary = getDictionary(locale);
  const otherLocale = locale === "es" ? "en" : "es";

  return <>
    <Header locale={locale} dict={dictionary} languageHref={privacyPath(otherLocale)} />
    <main id="main-content" className="privacy-page">
      <article className="shell privacy-page-content">
        <p className="section-kicker">{copy.kicker}</p>
        <h1>{copy.title}</h1>
        <p className="privacy-intro">{copy.intro}</p>

        <section className="privacy-section" aria-labelledby="privacy-controller-title">
          <h2 id="privacy-controller-title">{copy.controllerTitle}</h2>
          <p>{copy.controller}</p>
          <p><a href={`mailto:${site.privacyEmail}`} aria-label={`${copy.contactLabel}: ${site.privacyEmail}`}>{site.privacyEmail}</a></p>
        </section>

        <section className="privacy-section" aria-labelledby="privacy-consent-title">
          <h2 id="privacy-consent-title">{copy.consentTitle}</h2>
          <p>{copy.consent}</p>
        </section>

        <section className="privacy-section" aria-labelledby="privacy-analytics-title">
          <h2 id="privacy-analytics-title">{copy.analyticsTitle}</h2>
          <p>{copy.analytics}</p>
        </section>

        <section className="privacy-section" aria-labelledby="privacy-booking-title">
          <h2 id="privacy-booking-title">{copy.bookingTitle}</h2>
          <p>{copy.booking}</p>
        </section>

        <section className="privacy-section" aria-labelledby="privacy-map-title">
          <h2 id="privacy-map-title">{copy.mapTitle}</h2>
          <p>{copy.map}</p>
        </section>

        <section className="privacy-section" aria-labelledby="privacy-hosting-title">
          <h2 id="privacy-hosting-title">{copy.hostingTitle}</h2>
          <p>{copy.hosting}</p>
        </section>

        <section className="privacy-section" aria-labelledby="privacy-external-title">
          <h2 id="privacy-external-title">{copy.externalTitle}</h2>
          <p>{copy.external}</p>
        </section>

        <section className="privacy-section" aria-labelledby="privacy-rights-title">
          <h2 id="privacy-rights-title">{copy.rightsTitle}</h2>
          <p>{copy.rights}</p>
          <a href="https://www.gob.pe/9270-que-son-los-derechos-arco">{copy.rightsLink}</a>
        </section>

        <section className="privacy-section" aria-labelledby="privacy-links-title">
          <h2 id="privacy-links-title">{copy.linksTitle}</h2>
          <ul>{copy.providerLinks.map((provider) => <li key={provider.href}><a href={provider.href}>{provider.label}</a></li>)}</ul>
        </section>
      </article>
    </main>
    <Footer locale={locale} dict={dictionary} />
  </>;
}
