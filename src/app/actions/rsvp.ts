"use server";

import { upsertRsvp } from "@/lib/db";
import { normalizeMalaysianPhone } from "@/lib/phone";
import type { WeddingLocale } from "@/types/wedding";

export type RsvpField = "name" | "phone" | "attendance" | "guestCount" | "message";

export type RsvpState = {
  status: "idle" | "success" | "error";
  message: string;
  fieldErrors: Partial<Record<RsvpField, string>>;
};

const feedback = {
  ms: {
    name: "Sila masukkan nama yang sah.",
    phone: "Sila masukkan nombor telefon Malaysia yang sah.",
    attendance: "Sila pilih status kehadiran.",
    guestCount: "Bilangan tetamu mestilah antara 1 hingga 5.",
    message: "Ucapan mestilah 500 aksara atau kurang.",
    success: "Terima kasih. Maklum balas anda telah disimpan.",
    error: "Maklum balas belum dapat disimpan. Sila cuba lagi sebentar.",
  },
  en: {
    name: "Please enter a valid name.",
    phone: "Please enter a valid Malaysian phone number.",
    attendance: "Please choose whether you’ll attend.",
    guestCount: "The number of guests must be between 1 and 5.",
    message: "Your message must be 500 characters or fewer.",
    success: "Thank you. We’ve received your RSVP.",
    error: "We couldn’t save your RSVP. Please try again in a moment.",
  },
};

function validationError(field: RsvpField, message: string): RsvpState {
  return { status: "error", message: "", fieldErrors: { [field]: message } };
}

export async function submitRsvp(locale: WeddingLocale, _previous: RsvpState, formData: FormData): Promise<RsvpState> {
  const copy = feedback[locale === "en" ? "en" : "ms"];
  const name = String(formData.get("name") ?? "").trim();
  const phoneNumber = normalizeMalaysianPhone(String(formData.get("phone") ?? ""));
  const attendance = String(formData.get("attendance") ?? "");
  const rawGuestCount = Number(formData.get("guestCount") ?? 0);
  const message = String(formData.get("message") ?? "").trim();

  if (name.length < 2 || name.length > 120 || !/^[\p{L}\p{M}]+(?:\s+[\p{L}\p{M}]+)*$/u.test(name)) return validationError("name", copy.name);
  if (!phoneNumber) return validationError("phone", copy.phone);
  if (attendance !== "attending" && attendance !== "not_attending") {
    return validationError("attendance", copy.attendance);
  }
  const guestCount = attendance === "attending" ? rawGuestCount : 0;
  if (!Number.isInteger(guestCount) || guestCount < 0 || guestCount > 5) {
    return validationError("guestCount", copy.guestCount);
  }
  if (message.length > 500) return validationError("message", copy.message);

  try {
    await upsertRsvp({
      name,
      phoneNumber,
      attendance,
      guestCount,
      message: message || null,
    });
    return { status: "success", message: copy.success, fieldErrors: {} };
  } catch (error) {
    console.error("RSVP submission failed", error);
    return { status: "error", message: copy.error, fieldErrors: {} };
  }
}

