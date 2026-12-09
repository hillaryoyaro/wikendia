"use client";

import { useActionState } from "react";

import { resetPassword } from "../actions/reset-password";
import { PASSWORD_HINT } from "../constants";
import type { AuthActionState } from "../types";
import { AuthAlert } from "./auth-alert";
import { AuthField } from "./auth-field";
import { AuthSubmitButton } from "./auth-submit-button";

const initialState: AuthActionState = { success: false, errors: {} };

export const ResetPasswordForm = ({ token }: { token: string }) => {
  const [state, formAction] = useActionState(resetPassword, initialState);

  return (
    <form action={formAction} className="mt-5 space-y-4">
      <input type="hidden" name="token" value={token} />

      {state.errors.token && <AuthAlert>{state.errors.token[0]}</AuthAlert>}

      <AuthField
        id="reset-password"
        name="password"
        label="New password"
        type="password"
        autoComplete="new-password"
        minLength={8}
        hint={PASSWORD_HINT}
        errors={state.errors.password}
      />
      <AuthField
        id="reset-confirm-password"
        name="confirmPassword"
        label="Confirm new password"
        type="password"
        autoComplete="new-password"
        errors={state.errors.confirmPassword}
      />

      {state.message && <AuthAlert>{state.message}</AuthAlert>}

      <AuthSubmitButton pendingLabel="Updating password...">Update password</AuthSubmitButton>
    </form>
  );
};