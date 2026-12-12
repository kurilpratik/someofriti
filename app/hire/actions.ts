"use server";

import { emailEnquiry, markEmailed, saveEnquiry } from "@/lib/enquiries";
import {
  HIRE_FIELDS,
  validateHireFields,
  type HireFields,
  type HireState,
} from "@/lib/hire";

/**
 * Receives the /hire form. Validation runs again here (the browser's copy can
 * be skipped), then the enquiry is saved to Neon and emailed through Resend.
 *
 * Needs `DATABASE_URL` and `RESEND_API_KEY`. The two are independent: as long
 * as one of them works the enquiry isn't lost, so the visitor sees success and
 * the other failure is only logged.
 */
export async function sendEnquiry(
  _prev: HireState,
  formData: FormData,
): Promise<HireState> {
  // Hidden "website" field: people never see it, bots fill it in. Pretend it
  // went through so they don't retry.
  if (String(formData.get("website") ?? "").trim()) {
    return { status: "success", name: "" };
  }

  const fields = Object.fromEntries(
    HIRE_FIELDS.map((key) => [
      key,
      String(formData.get(key) ?? "")
        .trim()
        .slice(0, key === "message" ? 4000 : 300),
    ]),
  ) as HireFields;

  const fieldErrors = validateHireFields(fields);

  if (Object.keys(fieldErrors).length > 0) {
    return {
      status: "error",
      message: "A few blanks still need filling in.",
      fieldErrors,
    };
  }

  const id = crypto.randomUUID();
  const [saved, emailed] = await Promise.allSettled([
    saveEnquiry(id, fields),
    emailEnquiry(id, fields),
  ]);

  if (saved.status === "rejected") {
    console.error(`[hire] Saving enquiry ${id} failed:`, saved.reason);
  }
  if (emailed.status === "rejected") {
    console.error(`[hire] Emailing enquiry ${id} failed:`, emailed.reason);
  }

  if (saved.status === "rejected" && emailed.status === "rejected") {
    return {
      status: "error",
      message: "Something went wrong on the way, so this didn’t send.",
    };
  }

  if (saved.status === "fulfilled" && emailed.status === "fulfilled") {
    await markEmailed(id).catch((error) =>
      console.error(`[hire] Marking enquiry ${id} as emailed failed:`, error),
    );
  }

  return { status: "success", name: fields.name };
}
