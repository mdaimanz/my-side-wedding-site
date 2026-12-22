"use client";

import { useActionState } from "react";
import { submitRsvp, type RsvpState } from "@/app/actions/rsvp";
import { AddToCalendar } from "@/components/ui/add-to-calendar";
import { invitationCopy } from "@/data/invitation-copy";
import type { WeddingLocale } from "@/types/wedding";

const initialState: RsvpState = { status: "idle", message: "", fieldErrors: {} };

export function RsvpForm({ locale }: { locale: WeddingLocale }) {
  const [state, action, pending] = useActionState(submitRsvp.bind(null, locale), initialState);
  const copy = invitationCopy[locale].rsvp;

  return (
    <form action={action} className="rsvp-form" noValidate>
      {state.status === "error" && state.message && <p className="form-message error" role="alert">{state.message}</p>}
      <label htmlFor="name">{copy.name}
        {state.fieldErrors.name && <p className="form-message error" id="name-error" role="alert">{state.fieldErrors.name}</p>}
        <input id="name" name="name" autoComplete="name" maxLength={120} required onInput={(event) => { event.currentTarget.value = event.currentTarget.value.replace(/[^\p{L}\p{M}\s]/gu, ""); }} aria-invalid={Boolean(state.fieldErrors.name)} aria-describedby={state.fieldErrors.name ? "name-error" : undefined} />
      </label>
      <label htmlFor="phone">{copy.phone}
        {state.fieldErrors.phone && <p className="form-message error" id="phone-error" role="alert">{state.fieldErrors.phone}</p>}
        <input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="012-345 6789" required pattern="[0-9-]*" onInput={(event) => { event.currentTarget.value = event.currentTarget.value.replace(/[^0-9-]/g, ""); }} aria-invalid={Boolean(state.fieldErrors.phone)} aria-describedby={state.fieldErrors.phone ? "phone-error" : undefined} />
      </label>
      <fieldset>
        <legend>{copy.attendance}</legend>
        {state.fieldErrors.attendance && <p className="form-message error" id="attendance-error" role="alert">{state.fieldErrors.attendance}</p>}
        <label className="radio-label"><input type="radio" name="attendance" value="attending" required aria-describedby={state.fieldErrors.attendance ? "attendance-error" : undefined} /> {copy.attending}</label>
        <label className="radio-label"><input type="radio" name="attendance" value="not_attending" required aria-describedby={state.fieldErrors.attendance ? "attendance-error" : undefined} /> {copy.declining}</label>
      </fieldset>
      <label htmlFor="guestCount">{copy.guestCount}
        {state.fieldErrors.guestCount && <p className="form-message error" id="guest-count-error" role="alert">{state.fieldErrors.guestCount}</p>}
        <select id="guestCount" name="guestCount" defaultValue="1" aria-invalid={Boolean(state.fieldErrors.guestCount)} aria-describedby={state.fieldErrors.guestCount ? "guest-count-error" : undefined}>{Array.from({ length: 5 }, (_, index) => <option key={index + 1}>{index + 1}</option>)}</select>
      </label>
      <label htmlFor="message">{copy.wish} <span>{copy.optional}</span>
        {state.fieldErrors.message && <p className="form-message error" id="message-error" role="alert">{state.fieldErrors.message}</p>}
        <textarea id="message" name="message" rows={4} maxLength={500} aria-invalid={Boolean(state.fieldErrors.message)} aria-describedby={state.fieldErrors.message ? "message-error" : undefined} />
      </label>
      <button className="button button-primary" type="submit" disabled={pending}>{pending ? copy.saving : copy.submit}</button>
      <AddToCalendar locale={locale} />
      {state.status === "success" && state.message && <p className="form-message success" role="status">{state.message}</p>}
    </form>
  );
}

