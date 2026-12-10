"use client";

import { Suspense, useEffect, useState } from "react";
import { usePathname } from "next/navigation";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { LoginForm } from "@/features/auth/components/login-form";
import { RegisterForm } from "@/features/auth/components/register-form";

type AuthMode = "login" | "register";

const TABS: { mode: AuthMode; label: string }[] = [
  { mode: "login", label: "Log in" },
  { mode: "register", label: "Sign up" },
];

type AuthDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  defaultMode?: AuthMode;
};

export const AuthDialog = ({
  open,
  onOpenChange,
  defaultMode = "login",
}: AuthDialogProps) => {
  const pathname = usePathname();
  const [mode, setMode] = useState<AuthMode>(defaultMode);

  // Always start on the default tab when the dialog opens.
  useEffect(() => {
    if (open) setMode(defaultMode);
  }, [open, defaultMode]);

  // Return people to the page they were on, except the auth pages themselves.
  const returnTo =
    pathname.startsWith("/login") || pathname.startsWith("/register") ? "/" : pathname;

  const close = () => onOpenChange(false);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="flex max-h-[90dvh] flex-col gap-0 overflow-hidden rounded-2xl p-0 sm:max-w-md">
        <DialogHeader className="shrink-0 border-b border-ink-200 px-6 py-4 text-center">
          <DialogTitle className="text-base font-semibold text-ink-900">
            Log in or sign up
          </DialogTitle>
          <DialogDescription className="sr-only">
            Log in, create an account, or continue with Google to access Wikendia.
          </DialogDescription>
        </DialogHeader>

        {/* Scrollable body */}
        <div className="overflow-y-auto px-6 pb-6 pt-5">
          <h2 className="text-xl font-semibold text-ink-900">Welcome to Wikendia.com</h2>

          <div
            role="tablist"
            aria-label="Choose how to continue"
            className="mt-4 grid grid-cols-2 gap-1 rounded-full bg-ink-100 p-1"
          >
            {TABS.map((tab) => (
              <button
                key={tab.mode}
                type="button"
                role="tab"
                aria-selected={mode === tab.mode}
                onClick={() => setMode(tab.mode)}
                className={`rounded-full py-2 text-sm font-semibold transition ${
                  mode === tab.mode
                    ? "bg-surface text-ink-900 shadow-sm"
                    : "text-ink-500 hover:text-ink-800"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {mode === "login" ? (
            <Suspense>
              <LoginForm embedded callbackUrl={returnTo} onDone={close} />
            </Suspense>
          ) : (
            <RegisterForm callbackUrl={returnTo} />
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};