'use client';

import Link from "next/link";
import { useEffect } from "react";

export default function ThankYouPage() {
  useEffect(() => {
    const previousPage = document.referrer;
    const returnUrl = previousPage && new URL(previousPage).origin === window.location.origin
      ? previousPage
      : "/";
    const timer = window.setTimeout(() => window.location.assign(returnUrl), 5000);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <main className="thank-you-page">
      <section className="thank-you-card" aria-labelledby="thank-you-title">
        <div className="thank-you-check" role="img" aria-label="Registration successful">✓</div>
        <p className="thank-you-kicker">VECTORATRADE WEBINAR</p>
        <h1 id="thank-you-title">You’re registered!</h1>
        <p className="thank-you-copy">
          Thank you for saving your seat. Your registration has been received.
          We look forward to seeing you at the live session.
        </p>
        <Link className="button button-gold thank-you-home" href="/">
          Back to home <span aria-hidden="true">↗</span>
        </Link>
        <p className="thank-you-redirect">Returning to the previous page in 5 seconds…</p>
      </section>
    </main>
  );
}
