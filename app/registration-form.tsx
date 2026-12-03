'use client';

import { useState } from "react";

export default function RegistrationForm() {
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function submitRegistration(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;

    setSubmitting(true);
    setError("");
    try {
      const response = await fetch("/api/register", {
        method: "POST",
        body: new FormData(event.currentTarget),
        headers: { Accept: "application/json" },
      });
      if (!response.ok) {
        const result = await response.json().catch(() => null);
        throw new Error(result?.error ?? "Registration failed. Please try again.");
      }
      window.location.assign("/thank-you");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Registration failed. Please try again.");
      setSubmitting(false);
    }
  }

  return (
    <form className="registration-form" id="registration-form" aria-labelledby="registration-form-title" onSubmit={submitRegistration}>
      <h3 id="registration-form-title"><span className="registration-form-bolt" aria-hidden="true">⚡</span><span>Register for free</span></h3>
      <label htmlFor="attendee-name">Full name</label>
      <input id="attendee-name" name="name" type="text" autoComplete="name" placeholder="Your name" required />
      <label htmlFor="attendee-email">Email address</label>
      <input id="attendee-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required />
      <label htmlFor="attendee-phone">Mobile number</label>
      <input id="attendee-phone" name="phone" type="tel" autoComplete="tel" placeholder="Your mobile number" required />
      <label htmlFor="attendee-city">City</label>
      <input id="attendee-city" name="city" type="text" autoComplete="address-level2" placeholder="Your city" required />
      <label htmlFor="attendee-experience">Trading experience</label>
      <select id="attendee-experience" name="experience" defaultValue="" required>
        <option value="" disabled>Select your experience</option>
        <option value="beginner">Beginner — no prior experience</option>
        <option value="under-one-year">Less than 1 year</option>
        <option value="one-to-three-years">1–3 years</option>
        <option value="over-three-years">3+ years</option>
      </select>
      <button className="button button-gold" type="submit" disabled={submitting}>
        {submitting ? <>SAVING YOUR SEAT <span className="form-loading-dots" aria-label="Loading"><i /><i /><i /></span></> : "SAVE YOUR FREE SEAT"}
      </button>
      {error ? <p className="form-note form-error" role="alert">{error}</p> : <p className="form-note">Your details will be sent securely to our registration team.</p>}
    </form>
  );
}
