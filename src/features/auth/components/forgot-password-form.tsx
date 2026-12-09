"use client";

import { useActionState } from "react";

import { forgotPassword } from "../actions/forgot-password";
import type { AuthActionState } from "../types";
import { AuthAlert } from "./auth-alert";
import { AuthField } from "./auth-field";
import { AuthSubmitButton } from "./auth-submit-button";

const initialState: AuthActionState = { success: false, errors: {} };

export const ForgotPasswordForm = () => {
  const [state, formAction] = useActionState(forgotPassword, initialState);

  return (
    <form action={formAction} className="mt-5 space-y-4">
      <AuthField
        id="forgot-email"
        name="email"
        label="Email"
        type="email"
        autoComplete="email"
        placeholder="you@example.com"
        errors={state.errors.email}
      />

      {state.message && (
        <AuthAlert variant={state.success ? "success" : "error"}>{state.message}</AuthAlert>
      )}

      <AuthSubmitButton pendingLabel="Sending...">Send reset link</AuthSubmitButton>
    </form>
  );
};