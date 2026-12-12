import { neon } from "@neondatabase/serverless";

import type { HireFields } from "@/lib/hire";
import { CONTACT_EMAIL } from "@/lib/site";

/**
 * Where /hire enquiries go: a row in Neon (table in db/001_enquiries.sql) and
 * an email to CONTACT_EMAIL through Resend. Server only.
 */

// The address must be on a domain verified in Resend.
const FROM = "someofriti website <website@someofriti.com>";

function database() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL is not set");

  return neon(url, {
    fetchOptions: { signal: AbortSignal.timeout(10_000) },
  });
}

export async function saveEnquiry(id: string, fields: HireFields) {
  const sql = database();

  await sql`
    INSERT INTO enquiries (id, name, email, company, need, timeline, budget, message)
    VALUES (${id}, ${fields.name}, ${fields.email}, ${fields.company},
            ${fields.need}, ${fields.timeline}, ${fields.budget}, ${fields.message})
  `;
}

export async function markEmailed(id: string) {
  const sql = database();

  await sql`UPDATE enquiries SET emailed_at = now() WHERE id = ${id}`;
}

export async function emailEnquiry(id: string, fields: HireFields) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) throw new Error("RESEND_API_KEY is not set");

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      "Idempotency-Key": id,
    },
    body: JSON.stringify({
      from: FROM,
      to: [CONTACT_EMAIL],
      // Replying in the inbox writes straight back to the visitor.
      reply_to: fields.email,
      // A subject has to be one line.
      subject: `New enquiry from ${fields.name}`.replace(/\s+/g, " "),
      text: [
        `Name: ${fields.name}`,
        `Email: ${fields.email}`,
        `Company or project: ${fields.company || "-"}`,
        `Needs help with: ${fields.need}`,
        `Timeline: ${fields.timeline || "-"}`,
        `Budget: ${fields.budget || "-"}`,
        "",
        fields.message || "(no extra note)",
      ].join("\n"),
    }),
    signal: AbortSignal.timeout(10_000),
  });

  if (!response.ok) {
    throw new Error(
      `Resend responded ${response.status}: ${await response.text()}`,
    );
  }
}
