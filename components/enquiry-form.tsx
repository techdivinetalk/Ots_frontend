"use client";

function openEmailDraft(formData: FormData) {
  const name = String(formData.get("name") ?? "").trim();
  const company = String(formData.get("company") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();
  const subject = `Activation brief from ${name || "website visitor"}`;
  const body = [
    `Name: ${name}`,
    `Company: ${company}`,
    `Email: ${email}`,
    `Phone: ${phone}`,
    "",
    message,
  ].join("\n");

  window.location.href = `mailto:james@otscommunications.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function EnquiryForm() {
  return (
    <form
      className="enquiry-form"
      action={(formData) => openEmailDraft(formData)}
    >
      <p className="eyebrow">Tell us about it</p>
      <h2>Get your activation plan in 24 hours.</h2>
      <p className="form-intro">Share the essentials. We usually reply within one business day.</p>
      <div className="form-grid">
        <label>
          <span>Name *</span>
          <input autoComplete="name" name="name" placeholder="Your name" required />
        </label>
        <label>
          <span>Company</span>
          <input autoComplete="organization" name="company" placeholder="Brand or company" />
        </label>
        <label>
          <span>Email *</span>
          <input autoComplete="email" name="email" type="email" placeholder="you@company.com" required />
        </label>
        <label>
          <span>Phone</span>
          <input autoComplete="tel" name="phone" type="tel" placeholder="+91" />
        </label>
        <label className="form-full">
          <span>What do you want seen? *</span>
          <textarea name="message" placeholder="Tell us what you are planning, where and when." required rows={4} />
        </label>
      </div>
      <button className="button button-dark form-submit" type="submit">Open email to send <span aria-hidden="true">↗</span></button>
      <p className="form-note">This static enquiry form opens your email app with your message ready to send.</p>
    </form>
  );
}
