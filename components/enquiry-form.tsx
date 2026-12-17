"use client";

import { useState, type FormEvent } from "react";
import { apiBaseUrl } from "@/lib/ots-api";

export function EnquiryForm() {
  const [status, setStatus] = useState("");

  async function submitEnquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const body = Object.fromEntries(formData.entries());
    setStatus("Sending your enquiry…");

    try {
      const response = await fetch(`${apiBaseUrl}/enquiries`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(body),
      });
      if (!response.ok) throw new Error(`Request failed (${response.status})`);
      form.reset();
      setStatus("Thanks. Your enquiry has been sent.");
    } catch {
      setStatus("We could not send your enquiry. Please try again or email james@otscommunications.com.");
    }
  }

  return (
    <form className="enquiry-form" onSubmit={submitEnquiry}>
      <p className="eyebrow">Tell us about it</p>
      <h2>Get your activation plan in 24 hours.</h2>
      <p className="form-intro">Share the essentials. We usually reply within one business day.</p>
      <div className="form-grid">
        <label>
          <span>Name *</span>
          <input autoComplete="name" name="name" placeholder="Your name" required maxLength={100} />
        </label>
        <label>
          <span>Company</span>
          <input autoComplete="organization" name="company" placeholder="Brand or company" maxLength={150} />
        </label>
        <label>
          <span>Email *</span>
          <input autoComplete="email" name="email" type="email" placeholder="you@company.com" required maxLength={150} />
        </label>
        <label>
          <span>Phone *</span>
          <input autoComplete="tel" name="phone" type="tel" placeholder="+91" required maxLength={20} pattern="(?=.*[0-9])[0-9+ -]+" title="Use digits, spaces, plus signs or hyphens, and include at least one digit." />
        </label>
        <label className="form-full">
          <span>What do you want seen? *</span>
          <textarea name="message" placeholder="Tell us what you are planning, where and when." required minLength={10} maxLength={2000} rows={4} />
        </label>
      </div>
      <button className="button button-dark form-submit" type="submit">Send enquiry <span aria-hidden="true">↗</span></button>
      <p className="form-note" role="status" aria-live="polite">{status || "Your details are sent to the OTS enquiry API."}</p>
    </form>
  );
}
