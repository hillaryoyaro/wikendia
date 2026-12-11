import "server-only";

import { sendEmail } from "@/services/email/resend";
import { renderCodeEmail } from "@/services/email/templates";
import { CODE_EXPIRY_MINUTES } from "../constants";

export async function sendLoginCodeEmail(email: string, code: string) {
  const { html, text } = renderCodeEmail({
    title: "Your Wikendia verification code",
    intro: ["Use this code to log in or finish creating your Wikendia account."],
    code,
    footnote: [
      `This code expires in ${CODE_EXPIRY_MINUTES} minutes and can only be used once.`,
      "If you didn't request it, you can ignore this email. Never share this code with anyone.",
    ],
  });

  return sendEmail({ to: email, subject: `${code} is your Wikendia code`, html, text });
}