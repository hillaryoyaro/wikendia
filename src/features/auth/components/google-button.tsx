"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";

import GoogleIcon from "@/components/shared/common/google-icon";

type GoogleButtonProps = { label?: string; callbackUrl?: string };

export const GoogleButton = ({
  label = "Continue with Google",
  callbackUrl = "/",
}: GoogleButtonProps) => {
  const [loading, setLoading] = useState(false);

  async function handleClick() {
    setLoading(true);
    try {
      await signIn("google", { callbackUrl });
    } catch {
      setLoading(false);
    }
  }

  return (
    <button
      type="button"
      disabled={loading}
      onClick={handleClick}
      className="flex w-full items-center justify-center gap-2 rounded-xl border border-ink-300 bg-surface px-4 py-2.5 font-semibold text-ink-700 transition hover:bg-ink-100 focus:outline-none focus:ring-2 focus:ring-brand-500/30 disabled:cursor-not-allowed disabled:opacity-70"
    >
      {loading ? (
        "Redirecting to Google..."
      ) : (
        <>
          <GoogleIcon />
          {label}
        </>
      )}
    </button>
  );
};