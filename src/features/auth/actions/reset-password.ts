"use server";

import { redirect } from "next/navigation";

import { readForm } from "@/lib/utils/form";
import { resetPasswordSchema } from "../schemas/auth.schema";
import { resetUserPassword } from "../services/password.service";
import type { AuthActionState } from "../types";

export async function resetPassword(
  _prev: AuthActionState,
  formData: FormData
): Promise<AuthActionState> {
  const parsed = resetPasswordSchema.safeParse(
    readForm(formData, ["token", "password", "confirmPassword"] as const)
  );

  if (!parsed.success) {
    return { success: false, errors: parsed.error.flatten().fieldErrors };
  }

  try {
    const ok = await resetUserPassword(parsed.data.token, parsed.data.password);
    if (!ok) {
      return {
        success: false,
        errors: { token: ["This password reset link is invalid or has expired."] },
      };
    }
  } catch (error) {
    console.error("Reset password error:", error);
    return {
      success: false,
      errors: {},
      message: "Unable to reset your password. Please try again.",
    };
  }

  redirect("/login?passwordReset=success");
}