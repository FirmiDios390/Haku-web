import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { RoomsPage } from "@/components/RoomsPage";
import { isLocale, roomsPath } from "@/config/site";
import { localizedMetadata, pageJsonLd } from "@/config/seo";
import { getDictionary } from "@/i18n/dictionaries";

export function generateStaticParams({ params: { lang } }: { params: { lang: string } }) {
  return isLocale(lang) ? [{ rooms: roomsPath(lang).split("/")[2] }] : [];
}

function validRoomSlug(lang: string, rooms: string) {
  return isLocale(lang) && roomsPath(lang) === `/${lang}/${rooms}`;
}

function roomsTitle(lang: "es" | "en") {
  return lang === "es"
    ? "Habitaciones en Miraflores | HAKU HOSTEL Lima"
    : "Dorms & Private Rooms in Miraflores | HAKU HOSTEL";
}

type RoomsPageProps = { params: Promise<{ lang: string; rooms: string }> };

export async function generateMetadata({ params }: RoomsPageProps): Promise<Metadata> {
  const { lang, rooms } = await params;
  if (!isLocale(lang) || !validRoomSlug(lang, rooms)) return {};
  const dict = getDictionary(lang);
  return localizedMetadata(lang, "rooms", roomsTitle(lang), dict.rooms.pageDescription);
}

export default async function Page({ params }: RoomsPageProps) {
  const { lang, rooms } = await params;
  if (!isLocale(lang) || !validRoomSlug(lang, rooms)) notFound();
  const dict = getDictionary(lang);
  const title = roomsTitle(lang);
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: pageJsonLd(lang, "rooms", title, dict.rooms.pageDescription) }} />
    <RoomsPage locale={lang} dict={dict} />
  </>;
}
