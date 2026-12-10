import { Resend } from "resend";

const MAX_BODY_BYTES = 8_192;
const MAX_NAME_LENGTH = 100;
const MAX_EMAIL_LENGTH = 254;
const MAX_MESSAGE_LENGTH = 5_000;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function invalidSubmission(message: string, status = 400) {
  return Response.json({ error: message }, { status });
}

export async function POST(request: Request) {
  if (!request.headers.get("content-type")?.toLowerCase().startsWith("application/json")) {
    return invalidSubmission("Submit the contact form using JSON.", 415);
  }

  const contentLength = Number(request.headers.get("content-length"));
  if (contentLength > MAX_BODY_BYTES) {
    return invalidSubmission("The submitted message is too large.", 413);
  }

  const bodyText = await request.text();
  if (new TextEncoder().encode(bodyText).byteLength > MAX_BODY_BYTES) {
    return invalidSubmission("The submitted message is too large.", 413);
  }

  let payload: unknown;
  try {
    payload = JSON.parse(bodyText);
  } catch {
    return invalidSubmission("The submitted form data is invalid.");
  }

  if (!isRecord(payload)) {
    return invalidSubmission("The submitted form data is invalid.");
  }

  const { name, email, message, website } = payload;
  if (
    typeof name !== "string" ||
    typeof email !== "string" ||
    typeof message !== "string" ||
    typeof website !== "string"
  ) {
    return invalidSubmission("Please complete all contact fields.");
  }

  if (website.trim()) {
    return invalidSubmission("This submission could not be accepted.");
  }

  const trimmedName = name.trim();
  const trimmedEmail = email.trim();
  const trimmedMessage = message.trim();

  if (
    !trimmedName ||
    trimmedName.length > MAX_NAME_LENGTH ||
    !trimmedEmail ||
    trimmedEmail.length > MAX_EMAIL_LENGTH ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail) ||
    !trimmedMessage ||
    trimmedMessage.length > MAX_MESSAGE_LENGTH
  ) {
    return invalidSubmission("Please check your name, email, and message, then try again.");
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  const to = process.env.CONTACT_TO_EMAIL;

  if (!apiKey || !from || !to) {
    console.error("Contact form email is not configured. Set RESEND_API_KEY, CONTACT_FROM_EMAIL, and CONTACT_TO_EMAIL.");
    return invalidSubmission("The contact form is temporarily unavailable. Please email directly instead.", 503);
  }

  const resend = new Resend(apiKey);

  try {
    const { error } = await resend.emails.send({
      from,
      to,
      replyTo: trimmedEmail,
      subject: "New message from your portfolio contact form",
      text: `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\nMessage:\n${trimmedMessage}`,
    });

    if (error) {
      console.error("Resend rejected a contact form email.", error);
      return invalidSubmission("Your message could not be sent right now. Please try again later.", 502);
    }

    return Response.json({ ok: true });
  } catch (error) {
    console.error("Resend request failed while sending a contact form email.", error);
    return invalidSubmission("Your message could not be sent right now. Please try again later.", 502);
  }
}
