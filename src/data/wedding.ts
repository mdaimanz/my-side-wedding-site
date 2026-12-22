import type { WeddingDetails, WeddingLocale } from "@/types/wedding";

const schedule = [
  {
    ms: { time: "6.30 petang", title: "Ketibaan tetamu", description: "Jamuan makan bermula." },
    en: { time: "6:30 pm", title: "Guests arrive", description: "Dinner is served." },
  },
  {
    ms: { time: "8.00 malam", title: "Ketibaan pengantin", description: "Majlis bersanding dan doa selamat." },
    en: { time: "8:00 pm", title: "The couple arrives", description: "The couple takes their seats on the wedding dais, followed by a prayer." },
  },
  {
    ms: { time: "10.30 malam", title: "Majlis selesai", description: "Terima kasih atas kehadiran anda." },
    en: { time: "10:30 pm", title: "Reception ends", description: "Thank you for joining us." },
  },
];

export function weddingSchedule(locale: WeddingLocale) {
  return schedule.map((item) => item[locale]);
}

// Replace these starter values with the confirmed wedding details.
export const wedding: WeddingDetails = {
  couple: { partnerOne: "Aiman", partnerTwo: "Atiqah" },
  invitationFrom: ["Haji Masod bin Hj. Ahmad", "&", "Hajjah Norashafiza binti Hj. Md Said"],
  date: {
    iso: "2027-01-01T18:30:00+08:00",
    endIso: "2027-01-01T22:30:00+08:00",
    display: "1 Januari 2027",
    day: "Jumaat",
    time: "6.30 petang — 10.30 malam",
  },
  venue: {
    name: "Grandeur Beling Glasshall",
    address: "Lorong Melati, 47000 Sungai Buloh, Selangor",
    mapUrl: "https://maps.app.goo.gl/BwUFQgpYpyGwTaYM7",
  },
  schedule: weddingSchedule("ms"),
  contact: [
    { name: "Hj. Masod", phone: "+6019-2408681", href: "tel:+60192408681" },
  ],
};

export function weddingDate(locale: WeddingLocale) {
  const start = new Date(wedding.date.iso);
  const end = new Date(wedding.date.endIso);
  const timeZone = "Asia/Kuala_Lumpur";
  const format = (date: Date, options: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat(locale === "en" ? "en-GB" : "ms-MY", { timeZone, ...options }).format(date);
  const formatTime = (date: Date) => format(date, { hour: "numeric", minute: "2-digit", hour12: true });

  return {
    display: locale === "en" ? format(start, { day: "numeric", month: "long", year: "numeric" }) : wedding.date.display,
    day: locale === "en" ? format(start, { weekday: "long" }) : wedding.date.day,
    time: locale === "en" ? `${formatTime(start)} – ${formatTime(end)}` : wedding.date.time,
    dateNumber: format(start, { day: "2-digit" }),
    month: format(start, { month: "long" }),
    year: format(start, { year: "numeric" }),
  };
}

