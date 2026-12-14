"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";

import { deleteListingAction } from "../actions/delete-listing";

type DeleteListingButtonProps = { listingId: string; title: string };

export function DeleteListingButton({ listingId, title }: DeleteListingButtonProps) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  const handleClick = () => {
    if (!window.confirm(`Delete "${title}"? This can't be undone.`)) return;

    setError(null);
    startTransition(async () => {
      const result = await deleteListingAction(listingId);

      if (!result.ok) {
        setError(result.message ?? "We couldn't delete this listing.");
        return;
      }
      router.refresh();
    });
  };

  return (
    <div>
      <button
        type="button"
        onClick={handleClick}
        disabled={pending}
        className="rounded-full border border-red-300 px-4 py-1.5 text-sm font-medium text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {pending ? "Deleting..." : "Delete"}
      </button>
      {error && (
        <p role="alert" className="mt-1 max-w-48 text-xs text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}