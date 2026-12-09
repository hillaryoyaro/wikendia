import Link from "next/link";

import { AuthCard } from "@/features/auth/components/auth-card";
import { ResetPasswordForm } from "@/features/auth/components/reset-password-form";

export default async function ResetPasswordPage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string }>;
}) {
  const { token } = await searchParams;

  return (
    <AuthCard title="Choose a new password">
      {token ? (
        <ResetPasswordForm token={token} />
      ) : (
        <p className="mt-5 text-sm text-ink-600">
          This reset link is missing its token.{" "}
          <Link href="/forgot-password" className="font-medium text-brand-600 underline">
            Request a new one
          </Link>
          .
        </p>
      )}
    </AuthCard>
  );
}