import type { Metadata } from "next";
import { LanguageEntry } from "@/components/LanguageEntry";

export const metadata: Metadata = {
  title: "HAKU HOSTEL Lima",
  robots: { index: false, follow: true },
  icons: {
    icon: [
      { url: "/favicon-96.png", type: "image/png", sizes: "96x96" },
      { url: "/favicon.ico", type: "image/x-icon" },
    ],
  },
};

export default function Page() {
  return <LanguageEntry />;
}
