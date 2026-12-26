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
    analytics: "La web tiene una integración preparada para Google Analytics 4, pero su recopilación está bloqueada. Actualmente no se carga la etiqueta de Google Analytics ni se envían visitas o eventos a Google, incluso si aceptas el aviso. Si la recopilación se habilita en el futuro, esta política se actualizará antes de activarla para explicar los datos, finalidades y condiciones aplicables.",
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
    analytics: "The website has an integration prepared for Google Analytics 4, but collection is blocked. The Google Analytics tag is not currently loaded, and visits or events are not sent to Google, even if you accept the notice. If collection is enabled in the future, this policy will be updated before activation to explain the applicable data, purposes and conditions.",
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
