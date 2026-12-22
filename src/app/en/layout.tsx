import type { Metadata } from "next";
import { SiteDocument, siteIcons } from "@/components/layout/site-document";

export const metadata: Metadata = {
  title: "Aiman & Atiqah | Wedding Invitation",
  description: "You are invited to celebrate the wedding of Aiman and Atiqah.",
  icons: siteIcons,
};

export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return <SiteDocument locale="en">{children}</SiteDocument>;
}
