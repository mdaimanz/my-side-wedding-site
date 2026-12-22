import { SiteHeader } from "@/components/layout/site-header";
import { EventDetails } from "@/components/sections/event-details";
import { Hero } from "@/components/sections/hero";
import { Invitation } from "@/components/sections/invitation";
import { Rsvp } from "@/components/sections/rsvp";
import { WeddingWishes } from "@/components/sections/wedding-wishes";
import { SingleWaveDivider } from "@/components/ui/moving-waves";
import { WeddingExperience } from "@/components/ui/wedding-experience";
import { invitationCopy } from "@/data/invitation-copy";
import type { WeddingLocale } from "@/types/wedding";

export function WeddingInvitation({ locale }: { locale: WeddingLocale }) {
  const { footer } = invitationCopy[locale];
  return (
    <WeddingExperience locale={locale}>
      <SiteHeader locale={locale} />
      <Hero locale={locale} />
      <Invitation locale={locale} />
      <SingleWaveDivider reverseColors />
      <EventDetails locale={locale} />
      <SingleWaveDivider />
      <Rsvp locale={locale} />
      <SingleWaveDivider reverseColors />
      <WeddingWishes locale={locale} />
      <footer>
        <p className="eyebrow">{footer.heading}</p>
        <p>{footer.message}</p>
      </footer>
    </WeddingExperience>
  );
}

