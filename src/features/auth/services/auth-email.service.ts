import "server-only";

import { getAppUrl, sendEmail } from "@/services/email/resend";
import { renderActionEmail } from "@/services/email/templates";
import { RESET_TOKEN_EXPIRY_MINUTES } from "../constants";

export async function sendPasswordResetEmail(email: string, token: string) {
  const url = new URL("/reset-password", getAppUrl());
  url.searchParams.set("token", token);

  const { html, text } = renderActionEmail({
    title: "Reset your Wikendia password",
    intro: [
      "We received a request to reset your Wikendia account password.",
      "Click below to choose a new password.",
    ],
    ctaLabel: "Reset password",
    ctaUrl: url.toString(),
    footnote: [
      `This link expires in ${RESET_TOKEN_EXPIRY_MINUTES} minutes and can only be used once.`,
      "If you did not request this, you can ignore this email.",
    ],
  });

  return sendEmail({ to: email, subject: "Reset your Wikendia password", html, text });
}