"use client";

import { useState, type FormEvent } from "react";
import Swal from "sweetalert2";
import "sweetalert2/dist/sweetalert2.min.css";
import { apiBaseUrl } from "@/lib/ots-api";

type ApiRecord = Record<string, unknown>;

function isApiRecord(value: unknown): value is ApiRecord {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function apiReport(payload: unknown, status: number) {
  if (!isApiRecord(payload)) {
    const text = typeof payload === "string" ? payload.trim() : "";
    return text && text.length < 500 && !text.startsWith("<")
      ? text
      : `The API responded with status ${status} without a message.`;
  }

  const nestedData = isApiRecord(payload.data) ? payload.data : null;
  const message = typeof payload.message === "string"
    ? payload.message
    : typeof nestedData?.message === "string"
      ? nestedData.message
      : null;
  const errors = isApiRecord(payload.errors) ? Object.values(payload.errors) : [];
  const errorMessages = errors.flatMap((value) => {
    if (typeof value === "string") return [value];
    return Array.isArray(value) ? value.filter((item): item is string => typeof item === "string") : [];
  });
  const report = [message, ...errorMessages].filter((item): item is string => Boolean(item));

  return report.length > 0 ? report.join("\n") : `The API responded with status ${status}.`;
}

function showEnquiryAlert(title: string, text: string, icon: "success" | "error") {
  return Swal.fire({
    title,
    text,
    icon,
    confirmButtonText: "OK",
    confirmButtonColor: "#0c1e3e",
    background: "#f7f5eb",
    color: "#0c1e3e",
  });
}

export function EnquiryForm() {
  const [status, setStatus] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function submitEnquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const body = Object.fromEntries(formData.entries());
    setIsSubmitting(true);
    setStatus("Sending your enquiry…");

    try {
      let response: Response;
      let payload: unknown;

      try {
        response = await fetch(`${apiBaseUrl}/enquiries`, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(body),
        });
        const responseText = await response.text();
        payload = responseText.trim() ? responseText : null;
        if (typeof payload === "string") {
          try {
            payload = JSON.parse(payload) as unknown;
          } catch {
            // Keep plain-text API responses available for the report.
          }
        }
      } catch (error) {
        const detail = error instanceof Error ? error.message : "Unknown error";
        const report = `We could not reach the enquiry API. Please try again or use the contact details on this site. (${detail})`;
        setStatus(report);
        await showEnquiryAlert("Enquiry not sent", report, "error");
        return;
      }

      const report = apiReport(payload, response.status);
      if (!response.ok) {
        setStatus(report);
        await showEnquiryAlert("Enquiry not sent", report, "error");
        return;
      }

      form.reset();
      setStatus(report);
      await showEnquiryAlert("Enquiry sent", report, "success");
    } finally {
      setIsSubmitting(false);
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
          <input autoComplete="tel" name="phone" type="tel" placeholder="+91" required maxLength={20} pattern="(?=.*[0-9])[0-9+ \-]+" title="Use digits, spaces, plus signs or hyphens, and include at least one digit." />
        </label>
        <label className="form-full">
          <span>What do you want seen? *</span>
          <textarea name="message" placeholder="Tell us what you are planning, where and when." required minLength={10} maxLength={2000} rows={4} />
        </label>
      </div>
      <button className="button button-dark form-submit" type="submit" disabled={isSubmitting} aria-busy={isSubmitting}>
        {isSubmitting ? "Sending enquiry…" : "Send enquiry"} <span aria-hidden="true">↗</span>
      </button>
      <p className="form-note" role="status" aria-live="polite">{status || "Your details are sent to the OTS enquiry API."}</p>
    </form>
  );
}
