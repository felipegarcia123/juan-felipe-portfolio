"use client";

import { useActionState, useEffect, useRef } from "react";
import { submitContact, type ContactState } from "@/app/actions/contact";
import { contactLimits, type ContactField, type ContactValues } from "@/lib/contact/validation";
import type { Locale } from "@/lib/i18n/config";
import { Arrow } from "@/components/Arrow";

export type ContactFormLabels = {
  name: string;
  email: string;
  reason: string;
  reasonPlaceholder: string;
  reasons: { value: string; label: string }[];
  message: string;
  messageHint: string;
  honeypot: string;
  submit: string;
  sending: string;
  sendingStatus: string;
  notConfigured: string;
  successTitle: string;
  successText: string;
  successReply: string;
};

const initialState: ContactState = { attempt: 0, status: "idle" };
const emptyValues: ContactValues = { name: "", email: "", reason: "", message: "" };
const fieldOrder: ContactField[] = ["name", "email", "reason", "message"];

type Props = { locale: Locale; configured: boolean; publicEmail: string; labels: ContactFormLabels };

export function ContactForm({ locale, configured, publicEmail, labels }: Props) {
  const [state, formAction, pending] = useActionState(submitContact, initialState);
  const statusRef = useRef<HTMLDivElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);

  // Move focus to what changed: first invalid field, the success heading, or the status message.
  useEffect(() => {
    if (state.status === "idle") return;
    if (state.status === "success") return successRef.current?.focus();
    const invalid = state.status === "error" && fieldOrder.find((field) => state.fieldErrors?.[field]);
    if (invalid) document.getElementById(`contact-${invalid}`)?.focus();
    else statusRef.current?.focus();
  }, [state]);

  if (state.status === "success") {
    return (
      <div className="contact-success" role="status">
        <h3 ref={successRef} tabIndex={-1}>{labels.successTitle}</h3>
        <p>{labels.successText}{state.email ? <>. {labels.successReply} <strong>{state.email}</strong></> : null}.</p>
      </div>
    );
  }

  const values = "values" in state ? state.values : emptyValues;
  const errors = state.status === "error" ? state.fieldErrors ?? {} : {};
  const describedBy = (field: ContactField, hint?: string) => [hint, errors[field] && `contact-${field}-error`].filter(Boolean).join(" ") || undefined;
  const fieldError = (field: ContactField) => errors[field] ? <p id={`contact-${field}-error`} className="field-error">{errors[field]}</p> : null;
  const message = "message" in state ? state.message : null;

  return (
    <form key={state.attempt} action={formAction} className="contact-form" noValidate aria-describedby={configured ? undefined : "contact-unconfigured"}
      onSubmit={(event) => { if (pending) event.preventDefault(); }}>
      <input type="hidden" name="locale" value={locale} />
      {!configured && <p id="contact-unconfigured" className="form-notice">{labels.notConfigured} <a href={`mailto:${publicEmail}`}>{publicEmail}</a>.</p>}
      <div className="form-row">
        <div className="form-field">
          <label htmlFor="contact-name">{labels.name}</label>
          <input id="contact-name" name="name" type="text" autoComplete="name" required maxLength={contactLimits.name.max} defaultValue={values.name} aria-invalid={Boolean(errors.name)} aria-describedby={describedBy("name")} />
          {fieldError("name")}
        </div>
        <div className="form-field">
          <label htmlFor="contact-email">{labels.email}</label>
          <input id="contact-email" name="email" type="email" autoComplete="email" required maxLength={contactLimits.email.max} defaultValue={values.email} aria-invalid={Boolean(errors.email)} aria-describedby={describedBy("email")} />
          {fieldError("email")}
        </div>
      </div>
      <div className="form-field">
        <label htmlFor="contact-reason">{labels.reason}</label>
        <select id="contact-reason" name="reason" required defaultValue={values.reason} aria-invalid={Boolean(errors.reason)} aria-describedby={describedBy("reason")}>
          <option value="" disabled>{labels.reasonPlaceholder}</option>
          {labels.reasons.map((reason) => <option key={reason.value} value={reason.value}>{reason.label}</option>)}
        </select>
        {fieldError("reason")}
      </div>
      <div className="form-field">
        <label htmlFor="contact-message">{labels.message}</label>
        <textarea id="contact-message" name="message" rows={6} required minLength={contactLimits.message.min} maxLength={contactLimits.message.max} defaultValue={values.message} aria-invalid={Boolean(errors.message)} aria-describedby={describedBy("message", "contact-message-hint")} />
        <p id="contact-message-hint" className="field-hint">{labels.messageHint}</p>
        {fieldError("message")}
      </div>
      {/* Honeypot: hidden from people and assistive technology; bots that fill it are ignored. */}
      <div className="contact-hp" aria-hidden="true">
        <label htmlFor="contact-website">{labels.honeypot}</label>
        <input id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>
      <div ref={statusRef} tabIndex={-1} className={`form-status${message ? ` form-status-${state.status}` : ""}`} role="status" aria-live="polite">
        {pending ? labels.sendingStatus : message}
      </div>
      <button type="submit" className="button button-primary" aria-disabled={pending}>
        {pending ? labels.sending : <>{labels.submit} <Arrow /></>}
      </button>
    </form>
  );
}
