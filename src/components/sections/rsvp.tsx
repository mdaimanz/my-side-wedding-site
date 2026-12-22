import { invitationCopy } from "@/data/invitation-copy";
import type { WeddingLocale } from "@/types/wedding";
import { RsvpForm } from "./rsvp-form";

export function Rsvp({ locale }: { locale: WeddingLocale }) {
  const copy = invitationCopy[locale].rsvp;
  return (
    <section className="rsvp-section" id="rsvp">
      <div className="section rsvp-content">
        <div className="rsvp-intro">
          <p className="eyebrow">RSVP</p>
          <h2>{copy.heading}</h2>
          <p>{copy.introduction}</p>
        </div>
        <RsvpForm locale={locale} />
      </div>
    </section>
  );
}

