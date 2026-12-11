"use server";

import { CODE_EXPIRY_MINUTES } from "../constants";
import { requestCodeSchema, verifyCodeSchema } from "../schemas/auth.schema";
import { sendLoginCodeEmail } from "../services/auth-email.service";
import { findUserByEmail } from "../services/auth.service";
import {
  issueLoginCode,
  revokeLoginCode,
  verifyLoginCode,
} from "../services/login-code.service";
import type { CheckCodeResult, SendCodeResult } from "../types";

const isDev = process.env.NODE_ENV === "development";

export async function sendLoginCode(rawEmail: string): Promise<SendCodeResult> {
  const parsed = requestCodeSchema.safeParse({ email: rawEmail });
  if (!parsed.success) {
    return {
      success: false,
      message: parsed.error.flatten().fieldErrors.email?.[0] ?? "Enter a valid email address.",
    };
  }

  const { email } = parsed.data;

  try {
    // Same path for new and existing emails, so this never reveals who has an account.
    const issued = await issueLoginCode(email);
    if (!issued.ok) {
      return {
        success: false,
        message: `Please wait ${issued.retryAfter} seconds before requesting another code.`,
        retryAfter: issued.retryAfter,
      };
    }

    if (isDev) console.info(`[dev] login code for ${email}: ${issued.code}`);

    try {
      await sendLoginCodeEmail(email, issued.code);
    } catch (error) {
      console.error("Login code email error:", error);
      // In development the code is in the terminal, so keep going.
      if (!isDev) {
        await revokeLoginCode(email);
        return { success: false, message: "We couldn't send your code. Please try again." };
      }
    }

    return { success: true };
  } catch (error) {
    console.error("Send login code error:", error);
    return { success: false, message: "We couldn't send your code. Please try again." };
  }
}

// Checks the code WITHOUT using it up, so we know whether to ask for a profile.
// The code is consumed later by NextAuth's authorize().
export async function checkLoginCode(rawEmail: string, rawCode: string): Promise<CheckCodeResult> {
  const parsed = verifyCodeSchema.safeParse({ email: rawEmail, code: rawCode });
  if (!parsed.success) {
    const errors = parsed.error.flatten().fieldErrors;
    return {
      success: false,
      message: errors.code?.[0] ?? errors.email?.[0] ?? "Enter a valid code.",
    };
  }

  const { email, code } = parsed.data;

  try {
    const result = await verifyLoginCode(email, code);

    switch (result.status) {
      case "valid": {
        const user = await findUserByEmail(email);
        return { success: true, isNewUser: !user };
      }
      case "invalid":
        return {
          success: false,
          message:
            result.remaining > 0
              ? `That code isn't right. ${result.remaining} ${result.remaining === 1 ? "try" : "tries"} left.`
              : "That code isn't right. Request a new code.",
        };
      case "locked":
        return { success: false, message: "Too many incorrect attempts. Request a new code." };
      default:
        return {
          success: false,
          message: `That code has expired (codes last ${CODE_EXPIRY_MINUTES} minutes). Request a new one.`,
        };
    }
  } catch (error) {
    console.error("Check login code error:", error);
    return { success: false, message: "We couldn't check your code. Please try again." };
  }
}