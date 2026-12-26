import Image from "next/image";
import Link from "next/link";
import { ArrowIcon, InstagramIcon } from "@/components/Icons";
import { BookingLink } from "@/components/BookingLink";
import { PrivacyPreferencesButton } from "@/components/PrivacyPreferencesButton";
import { TrackedAnalyticsLink } from "@/components/TrackedAnalyticsLink";
import { homePath, privacyPath, roomsPath, site, type Locale } from "@/config/site";
import type { Dictionary } from "@/i18n/dictionaries";

export function Footer({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const home = homePath(locale);
  return <footer className="footer"><div className="shell footer-grid"><div className="footer-brand"><Image src={site.logo} alt="HAKU HOSTEL" width={96} height={73} unoptimized /><p>{dict.footer.tagline.split("\n").map((line) => <span key={line}>{line}<br /></span>)}</p></div><nav aria-label="Footer"><Link href={`${roomsPath(locale)}#rooms-top`}>{dict.footer.rooms}</Link><Link href={`${home}#experience`}>{dict.footer.experience}</Link><Link href={`${home}#gallery`}>{dict.nav.gallery}</Link><Link href={`${home}#location`}>{dict.footer.location}</Link><Link href={`${home}#stay-info`}>{dict.footer.info}</Link><Link href={privacyPath(locale)}>{dict.footer.privacy}</Link><PrivacyPreferencesButton label={dict.footer.preferences} /></nav><div className="footer-links"><TrackedAnalyticsLink href={site.instagramUrl} target="_blank" rel="noopener noreferrer" eventName="instagram_click" buttonLocation="footer"><InstagramIcon /> {dict.footer.contact} <ArrowIcon diagonal /></TrackedAnalyticsLink><BookingLink buttonLocation="footer">{dict.nav.book}</BookingLink></div></div><div className="shell footer-bottom"><span>© {new Date().getFullYear()} HAKU HOSTEL. {dict.footer.rights}</span><span>Miraflores / Lima / Perú</span><a href="#top">{dict.footer.top} ↑</a></div></footer>;
}
