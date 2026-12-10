"use client";

import { useState } from "react";

import { AuthDialog } from "./auth-dialog";

export const SignInButton = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="rounded-full bg-brand-500/15 px-4 py-2 text-sm font-semibold text-brand-600 transition hover:bg-brand-500/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/30"
      >
        Sign in
      </button>

      <AuthDialog open={open} onOpenChange={setOpen} />
    </>
  );
};