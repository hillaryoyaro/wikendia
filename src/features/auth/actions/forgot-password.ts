"use server";

import { after } from "next/server";

import { readForm } from "@/lib/utils/form";
import { forgotPasswordSchema } from "../schemas/auth.schema";
import { findUserByEmail } from "../services/auth.service";
import { sendPasswordResetEmail } from "../services/auth-email.service";
import { createPasswordResetToken } from "../services/password.service";
import type { AuthActionState } from "../types";

export async function forgotPassword(
  _prev: AuthActionState,
  formData: FormData
): Promise<AuthActionState> {
  const parsed = forgotPasswordSchema.safeParse(readForm(formData, ["email"] as const));

  if (!parsed.success) {
    return { success: false, errors: parsed.error.flatten().fieldErrors };
  }

  const { email } = parsed.data;

  // Runs after the response, so timing never reveals whether the account exists.
  after(async () => {
    try {
      const user = await findUserByEmail(email);
      if (!user?.email) return;
      const token = await createPasswordResetToken(user.id);
      await sendPasswordResetEmail(user.email, token);
    } catch (error) {
      console.error("Forgot password error:", error);
    }
  });

  return {
    success: true,
    errors: {},
    message: "If an account exists with that email, we've sent password reset instructions.",
  };
}