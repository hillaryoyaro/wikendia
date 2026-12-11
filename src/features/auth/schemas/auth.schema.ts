import { z } from "zod";

import { CODE_LENGTH, FIRST_NAME_MAX_LENGTH } from "../constants";
import { normalizeCode } from "../utils/code";

export const emailField = z
  .string()
  .trim()
  .toLowerCase()
  .email("Please enter a valid email address.");

export const firstNameField = z
  .string()
  .trim()
  .min(1, "Enter your first name.")
  .max(FIRST_NAME_MAX_LENGTH, `First name can't exceed ${FIRST_NAME_MAX_LENGTH} characters.`)
  .regex(/^\p{L}[\p{L}\s'’-]*$/u, "Use letters only.");

// Accepts "k7m-2qx", "K7M 2QX" and so on: normalized before the length check.
export const codeField = z
  .string()
  .transform(normalizeCode)
  .pipe(
    z
      .string()
      .regex(new RegExp(`^[A-Z0-9]{${CODE_LENGTH}}$`), `Enter the ${CODE_LENGTH}-character code.`)
  );

export const requestCodeSchema = z.object({ email: emailField });

export const verifyCodeSchema = z.object({ email: emailField, code: codeField });

// The "Finish signing up" step.
export const profileSchema = z.object({ firstName: firstNameField });

// Sent to NextAuth. firstName is only present when a new account is created.
export const signInWithCodeSchema = verifyCodeSchema.extend({
  firstName: firstNameField.optional(),
});

export type SignInWithCodeInput = z.infer<typeof signInWithCodeSchema>;
export type ProfileInput = z.infer<typeof profileSchema>;