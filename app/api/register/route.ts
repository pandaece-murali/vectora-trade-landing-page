import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const form = await request.formData();
  const name = String(form.get("name") ?? "").trim();
  const email = String(form.get("email") ?? "").trim();
  const phoneInput = String(form.get("phone") ?? "").trim();
  const phoneDigits = phoneInput.replace(/\D/g, "");
  const phone = phoneInput.startsWith("+") ? `+${phoneDigits}` : phoneInput;
  const city = String(form.get("city") ?? "").trim();
  const experience = String(form.get("experience") ?? "").trim();
  const experienceLabels: Record<string, string> = {
    beginner: "Beginner — no prior experience",
    "under-one-year": "Less than 1 year",
    "one-to-three-years": "1–3 years",
    "over-three-years": "3+ years",
  };

  if (!name || !email || !phone || !city || !experience) {
    return NextResponse.json({ error: "Please complete all fields." }, { status: 400 });
  }

  const apiKey = process.env.HIGHLEVEL_API_KEY;
  const locationId = process.env.HIGHLEVEL_LOCATION_ID;
  if (!apiKey || !locationId) {
    return NextResponse.json({ error: "Registration is temporarily unavailable." }, { status: 503 });
  }

  const [firstName, ...lastNameParts] = name.split(/\s+/);
  const response = await fetch("https://services.leadconnectorhq.com/contacts/upsert", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      Version: "2021-07-28",
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      locationId,
      firstName,
      lastName: lastNameParts.join(" "),
      name,
      email,
      phone,
      city,
      source: "VectoraTrade Trading Academy Webinar",
      tags: ["webinar-registration"],
      customFields: [{ key: "experience", fieldValue: experienceLabels[experience] ?? experience }],
    }),
    cache: "no-store",
  });

  if (!response.ok) {
    console.error("HighLevel contact upsert failed", response.status);
    return NextResponse.json({ error: "We could not save your registration. Please try again." }, { status: 502 });
  }

  if (request.headers.get("accept")?.includes("application/json")) {
    return NextResponse.json({ success: true });
  }

  return NextResponse.redirect(new URL("/thank-you", request.url), 303);
}
