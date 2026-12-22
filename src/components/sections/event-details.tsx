import { invitationCopy } from "@/data/invitation-copy";
import { wedding, weddingDate, weddingSchedule } from "@/data/wedding";
import { EventCountdown } from "@/components/ui/event-countdown";
import { SilkBackgroundAnimation } from "@/components/ui/silk-background-animation";
import type { WeddingLocale } from "@/types/wedding";

export function EventDetails({ locale }: { locale: WeddingLocale }) {
  const copy = invitationCopy[locale].event;
  const date = weddingDate(locale);

  return (
    <section className="section event-section" id="majlis">
      <div className="section-heading">
        <p className="eyebrow">{copy.label}</p>
        <h2>{copy.heading}</h2>
      </div>
      <div className="event-card">
        <div className="event-date-mark">
          <SilkBackgroundAnimation />
          <strong>{date.dateNumber}</strong>
          <span>{date.month}</span>
          <small>{date.year}</small>
          <EventCountdown targetDate={wedding.date.iso} locale={locale} />
        </div>
        <div className="event-information">
          <p className="event-day">{date.day}</p>
          <h3>{wedding.venue.name}</h3>
          <p>{wedding.venue.address}</p>
          <p className="event-time">{date.time}</p>
          <a className="event-map-link" href={wedding.venue.mapUrl} target="_blank" rel="noreferrer" aria-label={copy.mapLabel} title={copy.mapLabel}>
            {copy.map}
          </a>
        </div>
      </div>
      <div className="schedule">
        {weddingSchedule(locale).map((item, index) => (
          <article key={item.time}>
            <span className="schedule-index">0{index + 1}</span>
            <p>{item.time}</p>
            <h3>{item.title}</h3>
            <small>{item.description}</small>
          </article>
        ))}
      </div>
    </section>
  );
}

