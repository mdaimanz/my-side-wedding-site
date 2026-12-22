import { invitationCopy } from "@/data/invitation-copy";
import type { WeddingLocale } from "@/types/wedding";

export function SiteHeader({ locale }: { locale: WeddingLocale }) {
  const copy = invitationCopy[locale].navigation;
  return (
    <header className="site-header">
      <a className="monogram" href="#utama" aria-label={copy.top}>A<span>&amp;</span>A</a>
      <nav aria-label={copy.label}>
        <a href="#jemputan">{copy.invitation}</a><a href="#majlis">{copy.event}</a><a href="#rsvp">RSVP</a>
      </nav>
    </header>
  );
}

