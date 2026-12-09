"use server";

import { redirect } from "next/navigation";

import { readForm } from "@/lib/utils/form";
import { registerSchema } from "../schemas/auth.schema";
import { createUser, EmailTakenError } from "../services/auth.service";
import type { AuthActionState } from "../types";

export async function registerUser(
  _prev: AuthActionState,
  formData: FormData
): Promise<AuthActionState> {
  const raw = readForm(formData, ["name", "email", "password", "confirmPassword"] as const);
  const values = { name: raw.name, email: raw.email };

  const parsed = registerSchema.safeParse(raw);
  if (!parsed.success) {
    return { success: false, errors: parsed.error.flatten().fieldErrors, values };
  }

  try {
    const { name, email, password } = parsed.data;
    await createUser({ name, email, password });
  } catch (error) {
    if (error instanceof EmailTakenError) {
      return { success: false, errors: { email: [error.message] }, values };
    }
    console.error("Registration error:", error);
    return {
      success: false,
      errors: {},
      message: "Unable to create your account right now. Please try again.",
      values,
    };
  }

  // Outside try/catch because redirect() works by throwing.
  redirect("/login?registered=1");
}