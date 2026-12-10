"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { signIn } from "next-auth/react";

import { getSafeRedirect } from "@/lib/utils/safe-redirect";
import { AuthAlert } from "./auth-alert";
import { AuthDivider } from "./auth-divider";
import { AuthField } from "./auth-field";
import { AuthSubmitButton } from "./auth-submit-button";
import { GoogleButton } from "./google-button";

const ERROR_MESSAGES: Record<string, string> = {
  CredentialsSignin: "Invalid email or password.",
  OAuthAccountNotLinked:
    "This email is already registered with a password. Log in with your email and password instead.",
};
const DEFAULT_ERROR = "Something went wrong. Please try again.";

type LoginFormProps = {
  embedded?: boolean;
  callbackUrl?: string;
  onDone?: () => void;
};

export const LoginForm = ({ embedded = false, callbackUrl, onDone }: LoginFormProps) => {
  const router = useRouter();
  const params = useSearchParams();

  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // On the /login page, messages come from the URL. In the popup they don't.
  const urlError = embedded ? null : params.get("error");
  const message =
    error ?? (urlError ? (ERROR_MESSAGES[urlError] ?? DEFAULT_ERROR) : null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError(null);

    const form = new FormData(event.currentTarget);
    const target =
      callbackUrl ?? getSafeRedirect(params.get("callbackUrl"), window.location.origin);

    const result = await signIn("credentials", {
      email: String(form.get("email") ?? "").trim().toLowerCase(),
      password: String(form.get("password") ?? ""),
      redirect: false,
    });

    if (result?.error) {
      setError(ERROR_MESSAGES[result.error] ?? "Invalid email or password.");
      setPending(false);
      return;
    }

    onDone?.();
    router.push(target);
    router.refresh(); // re-runs the server Navbar so the menu shows the new user
  }

  return (
    <div>
      {!embedded && (
        <div className="mt-4 space-y-2">
          {params.get("registered") && (
            <AuthAlert variant="success">Account created. Log in to continue.</AuthAlert>
          )}
          {params.get("passwordReset") === "success" && (
            <AuthAlert variant="success">
              Your password was updated. Log in with the new one.
            </AuthAlert>
          )}
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-5 space-y-4">
        <AuthField
          id={embedded ? "dialog-login-email" : "login-email"}
          name="email"
          label="Email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          defaultValue={embedded ? undefined : (params.get("email") ?? undefined)}
        />
        <AuthField
          id={embedded ? "dialog-login-password" : "login-password"}
          name="password"
          label="Password"
          type="password"
          autoComplete="current-password"
          placeholder="Your password"
        />

        <div className="text-right">
          <Link
            href="/forgot-password"
            onClick={onDone}
            className="text-sm font-medium text-brand-600 hover:underline"
          >
            Forgot password?
          </Link>
        </div>

        {message && <AuthAlert>{message}</AuthAlert>}

        <AuthSubmitButton pending={pending} pendingLabel="Logging in...">
          Log in
        </AuthSubmitButton>
      </form>

      <AuthDivider />
      <GoogleButton callbackUrl={callbackUrl} />
    </div>
  );
};