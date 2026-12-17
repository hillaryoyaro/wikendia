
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
        className="rounded-full bg-brand-500 px-5 py-2 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-brand-600 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 focus-visible:ring-offset-2 active:scale-[0.98]"
      >
        Sign in
      </button>

      <AuthDialog
        open={open}
        onOpenChange={setOpen}
      />
    </>
  );
};
