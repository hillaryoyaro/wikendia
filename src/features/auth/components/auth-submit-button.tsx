"use client";

import { useFormStatus } from "react-dom";

type AuthSubmitButtonProps = {
  children: React.ReactNode;
  pendingLabel: string;
  pending?: boolean; // for client-side submits (login); server actions use useFormStatus
};

export const AuthSubmitButton = ({ children, pendingLabel, pending }: AuthSubmitButtonProps) => {
  const status = useFormStatus();
  const isPending = pending ?? status.pending;

  return (
    <button
      type="submit"
      disabled={isPending}
      className="w-full rounded-xl bg-brand-500 px-4 py-2.5 font-semibold text-white transition hover:bg-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-500/30 disabled:cursor-not-allowed disabled:opacity-70"
    >
      {isPending ? pendingLabel : children}
    </button>
  );
};