"use client";

import { useActionState } from "react";

import { registerUser } from "../actions/register-user";
import { PASSWORD_HINT } from "../constants";
import type { AuthActionState } from "../types";
import { AuthAlert } from "./auth-alert";
import { AuthDivider } from "./auth-divider";
import { AuthField } from "./auth-field";
import { AuthSubmitButton } from "./auth-submit-button";
import { GoogleButton } from "./google-button";

const initialState: AuthActionState = { success: false, errors: {} };

type RegisterFormProps = {
  // Where Google sign-up returns to. Defaults to "/".
  callbackUrl?: string;
};

export const RegisterForm = ({ callbackUrl }: RegisterFormProps) => {
  const [state, formAction] = useActionState(registerUser, initialState);

  return (
    <div>
      <form action={formAction} className="mt-5 space-y-4">
        <AuthField
          id="register-name"
          name="name"
          label="Full name"
          autoComplete="name"
          placeholder="Your full name"
          defaultValue={state.values?.name}
          errors={state.errors.name}
        />
        <AuthField
          id="register-email"
          name="email"
          label="Email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          defaultValue={state.values?.email}
          errors={state.errors.email}
        />
        <AuthField
          id="register-password"
          name="password"
          label="Password"
          type="password"
          autoComplete="new-password"
          minLength={8}
          placeholder="Create a password"
          hint={PASSWORD_HINT}
          errors={state.errors.password}
        />
        <AuthField
          id="register-confirm-password"
          name="confirmPassword"
          label="Confirm password"
          type="password"
          autoComplete="new-password"
          placeholder="Repeat your password"
          errors={state.errors.confirmPassword}
        />

        {state.message && <AuthAlert>{state.message}</AuthAlert>}

        <AuthSubmitButton pendingLabel="Creating your account...">Create account</AuthSubmitButton>
      </form>

      <AuthDivider />
      <GoogleButton label="Sign up with Google" callbackUrl={callbackUrl} />
    </div>
  );
};