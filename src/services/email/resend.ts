import "server-only";
import { Resend } from "resend";

let client: Resend | null = null;

function getResend() {
  if (!client) {
    const key = process.env.RESEND_API_KEY;
    if (!key) throw new Error("RESEND_API_KEY is not configured.");
    client = new Resend(key);
  }
  return client;
}

export function getAppUrl() {
  const url = process.env.NEXTAUTH_URL;
  if (!url) throw new Error("NEXTAUTH_URL is not configured.");
  return url.replace(/\/$/, "");
}

type SendEmailInput = { to: string; subject: string; html: string; text: string };

export async function sendEmail({ to, subject, html, text }: SendEmailInput) {
  const from = process.env.RESEND_FROM_EMAIL;
  if (!from) throw new Error("RESEND_FROM_EMAIL is not configured.");

  const { data, error } = await getResend().emails.send({
    from,
    to: [to],
    subject,
    html,
    text,
  });

  if (error) {
    console.error("Resend error:", error);
    throw new Error("Unable to send email.");
  }
  return data;
}