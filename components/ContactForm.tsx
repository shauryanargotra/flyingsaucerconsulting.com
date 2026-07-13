"use client";

import { useState, type FormEvent } from "react";
import {
  buildContactMailto,
  CONTACT_LIMITS,
} from "@/lib/contact-mailto";

type ContactFormProps = {
  recipient: string;
};

function readFormValue(data: FormData, name: string) {
  const value = data.get(name);
  return typeof value === "string" ? value : "";
}

export function ContactForm({ recipient }: ContactFormProps) {
  const [status, setStatus] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const data = new FormData(event.currentTarget);

    try {
      const mailto = buildContactMailto(recipient, {
        name: readFormValue(data, "name"),
        email: readFormValue(data, "email"),
        company: readFormValue(data, "company"),
        topic: readFormValue(data, "topic"),
        challenge: readFormValue(data, "challenge"),
      });

      setStatus(
        "Your email application should open with a prepared message. Review it there before sending.",
      );
      window.requestAnimationFrame(() => window.location.assign(mailto));
    } catch {
      setStatus(
        `We could not prepare the message. Please review the fields or email ${recipient} directly.`,
      );
    }
  }

  return (
    <>
      <form
        className="contact-form"
        action="/contact/"
        method="post"
        onSubmit={handleSubmit}
        aria-labelledby="contact-form-title"
        aria-describedby="contact-form-note"
      >
        <p className="eyebrow">Tell us what is stuck</p>
        <h2 id="contact-form-title">Outline the current constraint.</h2>
        <div className="form-grid">
          <div className="field">
            <label htmlFor="name">Name</label>
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              maxLength={CONTACT_LIMITS.name}
              required
            />
          </div>
          <div className="field">
            <label htmlFor="email">Work email</label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              maxLength={CONTACT_LIMITS.email}
              required
            />
          </div>
          <div className="field">
            <label htmlFor="company">Company</label>
            <input
              id="company"
              name="company"
              type="text"
              autoComplete="organization"
              maxLength={CONTACT_LIMITS.company}
            />
          </div>
          <div className="field">
            <label htmlFor="topic">Primary area <span>(optional)</span></label>
            <select id="topic" name="topic" defaultValue="">
              <option value="" disabled>Select one</option>
              <option>Profit and growth</option>
              <option>Project delivery</option>
              <option>Leadership and transformation</option>
              <option>Service delivery</option>
              <option>Software solution</option>
              <option>Other</option>
            </select>
          </div>
          <div className="field field-full">
            <label htmlFor="challenge">What outcome is being constrained?</label>
            <textarea
              id="challenge"
              name="challenge"
              placeholder="Briefly describe the current situation, the desired result, and what has already been tried."
              maxLength={CONTACT_LIMITS.challenge}
              required
            />
          </div>
          <div className="field-full">
            <button className="button" type="submit">Prepare email</button>
            <p className="form-note" id="contact-form-note">
              Your details remain on this secure page until you select Prepare
              email. We then pass an encoded draft to your chosen email
              application for review; nothing is submitted to this website or a
              third-party form service. Please do not include confidential,
              financial, or personal information before an NDA is in place.
            </p>
            <p className="form-status" role="status" aria-live="polite">
              {status}
            </p>
          </div>
        </div>
      </form>

      <noscript>
        <p className="contact-noscript">
          JavaScript is required to prepare a message from this form. You can
          email <a href={`mailto:${recipient}`}>{recipient}</a> directly instead.
        </p>
      </noscript>
    </>
  );
}
