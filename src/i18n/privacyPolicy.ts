import type { Locale } from "@/config/site";

export type PrivacyPolicyCopy = {
  kicker: string;
  title: string;
  intro: string;
  controllerTitle: string;
  controller: string;
  contactLabel: string;
  consentTitle: string;
  consent: string;
  analyticsTitle: string;
  analytics: string;
  bookingTitle: string;
  booking: string;
  mapTitle: string;
  map: string;
  hostingTitle: string;
  hosting: string;
  externalTitle: string;
  external: string;
  rightsTitle: string;
  rights: string;
  rightsLink: string;
  linksTitle: string;
  providerLinks: readonly { label: string; href: string }[];
};

const copy: Record<Locale, PrivacyPolicyCopy> = {
  es: {
    kicker: "Privacidad / HAKU HOSTEL",
    title: "Política de privacidad",
    intro: "Esta página explica qué ocurre con la información cuando visitas haku-hostel.com y qué servicios externos se conectan desde el sitio.",
    controllerTitle: "Responsable y contacto",
    controller: "El responsable es SERVICIOS GENERALES MARGARA PERU E.I.R.L. (RUC 20613923498). Para consultas sobre privacidad o solicitudes relacionadas con tus datos, escribe a:",
    contactLabel: "Correo de contacto de HAKU HOSTEL",
    consentTitle: "Elección sobre analítica",
    consent: "El aviso guarda la opción que eliges —aceptar o rechazar— en el almacenamiento local de tu navegador para recordar tu decisión. Esta preferencia permanece en tu dispositivo hasta que la borres desde el navegador; el sitio no la envía a HAKU HOSTEL ni a Google.",
    analyticsTitle: "Google Analytics 4",
    analytics: "La integración de Google Analytics 4 está preparada, pero permanece desactivada hasta la aprobación final. Si se activa, la etiqueta solo se cargará después de que aceptes la analítica y únicamente en https://haku-hostel.com. Podrá enviar vistas de página y eventos de interacción limitados: clics en botones de reserva, apertura del selector de fechas, clics en enlaces externos de reserva, WhatsApp, categorías de habitaciones, cambio manual de idioma, indicaciones y enlaces a Instagram. Estos eventos incluyen la ruta e idioma de la página y, según el caso, la ubicación del botón, categoría de habitación o idioma elegido. No incluyen datos personales, fechas ni pagos, y HAKU no lee el contenido del iframe de BananaDesk. Abrir el selector o hacer clic en un enlace no significa que una reserva haya sido confirmada. Google Analytics puede usar cookies propias e información técnica del dispositivo y navegador; Google indica que usa la dirección IP durante la recopilación para tareas del servicio y derivar ubicación general, y después la descarta sin registrarla en Analytics. Los datos de usuario y eventos de la propiedad están configurados para conservarse 14 meses, sin reiniciar ese periodo por nueva actividad. Si rechazas o retiras tu consentimiento, se bloquean los envíos posteriores, se actualiza el estado de analítica a denegado y el sitio elimina las cookies de Analytics accesibles. Actualmente GA4 no recopila información desde este sitio.",
    bookingTitle: "Disponibilidad y reservas",
    booking: "El selector de fechas se carga desde BananaDesk cuando eliges consultar disponibilidad. La web de HAKU no lee el contenido del iframe. La información que ingreses dentro del servicio de reservas es tratada por el proveedor según su propia política; revísala antes de compartir datos. HAKU no registra en esta página las fechas, datos personales ni información de pago que introduzcas allí.",
    mapTitle: "Mapa y ubicación",
    map: "El mapa de ubicación usa MapLibre para mostrar recursos cartográficos públicos de OpenFreeMap y datos de OpenStreetMap. El mapa se carga cuando te acercas a esa sección. Para entregar cada recurso, el navegador realiza solicitudes al servicio cartográfico; consulta su política para conocer qué información técnica procesa y cómo la gestiona.",
    hostingTitle: "Entrega del sitio",
    hosting: "El sitio está publicado mediante Cloudflare Pages. Las solicitudes necesarias para entregar las páginas y sus recursos pasan por la infraestructura de Cloudflare. Consulta el aviso de Cloudflare para conocer cómo describe el tratamiento de datos de red y seguridad. HAKU no declara aquí periodos de conservación de registros de la plataforma que no controla.",
    externalTitle: "Enlaces a otros servicios",
    external: "El sitio ofrece enlaces a Google Maps, WhatsApp e Instagram. Al abrirlos, pasas al servicio correspondiente y ese proveedor aplica sus propios términos y políticas. HAKU no controla el tratamiento que realizan esos servicios.",
    rightsTitle: "Tus derechos y solicitudes",
    rights: "La legislación peruana reconoce derechos sobre los datos personales, incluidos acceso, rectificación, cancelación y oposición. Puedes dirigir una solicitud a HAKU HOSTEL al correo indicado arriba. La Autoridad Nacional de Protección de Datos Personales publica información sobre estos derechos.",
    rightsLink: "Información oficial sobre los derechos ARCO",
    linksTitle: "Políticas de los servicios externos",
    providerLinks: [
      { label: "BananaDesk", href: "https://bananadesk.com/privacy-policy" },
      { label: "OpenFreeMap", href: "https://openfreemap.org/privacy/" },
      { label: "Cloudflare", href: "https://www.cloudflare.com/privacypolicy/" },
      { label: "Google", href: "https://policies.google.com/privacy" },
      { label: "WhatsApp", href: "https://www.whatsapp.com/legal/privacy-policy" },
      { label: "Instagram", href: "https://privacycenter.instagram.com/policy/" },
    ],
  },
  en: {
    kicker: "Privacy / HAKU HOSTEL",
    title: "Privacy policy",
    intro: "This page explains what happens to information when you visit haku-hostel.com and which external services connect from the site.",
    controllerTitle: "Controller and contact",
    controller: "The controller is SERVICIOS GENERALES MARGARA PERU E.I.R.L. (Peruvian tax ID/RUC 20613923498). For privacy questions or requests about your data, contact:",
    contactLabel: "HAKU HOSTEL contact email",
    consentTitle: "Your analytics choice",
    consent: "The notice saves your choice —accept or reject— in your browser’s local storage so it can remember your decision. This preference remains on your device until you clear it in your browser; the site does not send it to HAKU HOSTEL or Google.",
    analyticsTitle: "Google Analytics 4",
    analytics: "The Google Analytics 4 integration is prepared but remains disabled until final approval. If activated, the tag will load only after you accept analytics and only on https://haku-hostel.com. It may send page views and limited interaction events: clicks on booking buttons, opening the date selector, clicks on external booking links, WhatsApp, room categories, manual language changes, directions and Instagram links. These events include the page route and language and, where relevant, the button location, room category or selected language. They do not include personal details, dates or payments, and HAKU does not read the BananaDesk iframe contents. Opening the selector or clicking a link does not mean a booking has been confirmed. Google Analytics may use first-party cookies and device and browser technical information; Google says it uses the IP address during collection for service operations and to derive general location, then discards it without logging it in Analytics. User and event data in the property are configured for 14-month retention, without resetting the retention period when new activity occurs. If you reject or withdraw consent, subsequent sends are blocked, the analytics consent state is updated to denied and the site deletes accessible Analytics cookies. GA4 currently collects no information from this website.",
    bookingTitle: "Availability and bookings",
    booking: "The date selector loads from BananaDesk when you choose to check availability. HAKU’s website does not read the iframe contents. Information you enter in the booking service is handled by the provider under its own policy; please review it before sharing data. HAKU does not record the dates, personal details or payment information you enter there on this webpage.",
    mapTitle: "Map and location",
    map: "The location map uses MapLibre to display public cartographic resources from OpenFreeMap and OpenStreetMap data. The map loads when you approach that section. To deliver map resources, your browser sends requests to the mapping service; please review its policy for information about the technical data it processes and how it handles it.",
    hostingTitle: "Website delivery",
    hosting: "The site is published through Cloudflare Pages. Requests needed to deliver pages and their resources pass through Cloudflare infrastructure. Please review Cloudflare’s notice for its description of network and security data processing. HAKU does not state retention periods for platform logs it does not control.",
    externalTitle: "Links to other services",
    external: "The site links to Google Maps, WhatsApp and Instagram. When you open them, you move to the relevant service and that provider’s own terms and privacy policies apply. HAKU does not control how those services process information.",
    rightsTitle: "Your rights and requests",
    rights: "Peruvian law recognizes rights over personal data, including access, rectification, cancellation and objection. You can send a request to HAKU HOSTEL using the email above. Peru’s National Authority for Personal Data Protection provides information about these rights.",
    rightsLink: "Official information about ARCO rights",
    linksTitle: "External service privacy policies",
    providerLinks: [
      { label: "BananaDesk", href: "https://bananadesk.com/privacy-policy" },
      { label: "OpenFreeMap", href: "https://openfreemap.org/privacy/" },
      { label: "Cloudflare", href: "https://www.cloudflare.com/privacypolicy/" },
      { label: "Google", href: "https://policies.google.com/privacy" },
      { label: "WhatsApp", href: "https://www.whatsapp.com/legal/privacy-policy" },
      { label: "Instagram", href: "https://privacycenter.instagram.com/policy/" },
    ],
  },
};

export const getPrivacyPolicyCopy = (locale: Locale) => copy[locale];
