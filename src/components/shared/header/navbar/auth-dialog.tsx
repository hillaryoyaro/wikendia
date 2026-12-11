"use client";

import { usePathname } from "next/navigation";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { EmailCodeFlow } from "@/features/auth/components/email-code-flow";

type AuthDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export const AuthDialog = ({ open, onOpenChange }: AuthDialogProps) => {
  const pathname = usePathname();

  // Return people to the page they were on, except the auth pages themselves.
  const returnTo =
    pathname.startsWith("/login") || pathname.startsWith("/register") ? "/" : pathname;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="flex max-h-[90dvh] flex-col gap-0 overflow-hidden rounded-2xl p-0 sm:max-w-md">
        <DialogHeader className="shrink-0 border-b border-ink-200 px-6 py-4 text-center">
          <DialogTitle className="text-base font-semibold text-ink-900">
            Log in or sign up
          </DialogTitle>
          <DialogDescription className="sr-only">
            Confirm your email with a code, or continue with Google.
          </DialogDescription>
        </DialogHeader>

        {/* Scrollable body: min-h-0 lets it shrink inside the flex column */}
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-6 pb-6 pt-5">
          <EmailCodeFlow callbackUrl={returnTo} onDone={() => onOpenChange(false)} />
        </div>
      </DialogContent>
    </Dialog>
  );
};