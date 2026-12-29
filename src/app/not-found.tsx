import type { Metadata } from "next";
import "@fontsource/manrope/500.css";
import "@fontsource/dm-sans/400.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Página no encontrada | Page not found | HAKU HOSTEL",
  robots: { index: false, follow: true },
  icons: {
    icon: [
      { url: "/favicon-96.png", type: "image/png", sizes: "96x96" },
      { url: "/favicon.ico", type: "image/x-icon" },
    ],
  },
};

export default function NotFound() {
  return (
    <main className="rooms-page-hero shell" id="main-content">
      <div className="section-kicker">HAKU HOSTEL / 404</div>
      <h1>
        Esta página no está disponible.
        <br />
        <em lang="en">Page not found.</em>
      </h1>
      <p>Vuelve al inicio para seguir explorando HAKU HOSTEL.</p>
      <p lang="en">Return to the home page to keep exploring HAKU HOSTEL.</p>
      <nav className="hero-actions" aria-label="Elegir idioma / Choose language">
        <a className="button button-blue" href="/es" hrefLang="es">Volver al inicio · Español</a>
        <a className="button button-outline" href="/en" hrefLang="en" lang="en">Back to home · English</a>
      </nav>
    </main>
  );
}
