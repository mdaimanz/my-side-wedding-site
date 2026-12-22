import type { Metadata } from "next";
import { SiteDocument, siteIcons } from "@/components/layout/site-document";

export const metadata: Metadata = {
  title: "Aiman & Atiqah | Walimatul Urus",
  description: "Jemputan ke majlis perkahwinan Aiman dan Atiqah.",
  icons: siteIcons,
};

export default function MalayLayout({ children }: { children: React.ReactNode }) {
  return <SiteDocument locale="ms">{children}</SiteDocument>;
}
