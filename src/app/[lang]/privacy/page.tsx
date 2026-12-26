import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PrivacyPolicyPage } from "@/components/PrivacyPolicyPage";
import { isLocale } from "@/config/site";
import { privacyMetadata } from "@/config/seo";

type PrivacyPageProps = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: PrivacyPageProps): Promise<Metadata> {
  const { lang } = await params;
  return isLocale(lang) ? privacyMetadata(lang) : {};
}

export default async function Page({ params }: PrivacyPageProps) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return <PrivacyPolicyPage locale={lang} />;
}
