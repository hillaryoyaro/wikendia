import { AuthCard } from "@/features/auth/components/auth-card";
import { EmailCodeFlow } from "@/features/auth/components/email-code-flow";
import { AUTH_ERROR_DEFAULT, AUTH_ERROR_MESSAGES } from "@/features/auth/constants";
import { getSafeRedirect } from "@/lib/utils/safe-redirect";

type LoginPageProps = {
  searchParams: Promise<{ callbackUrl?: string; error?: string }>;
};

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const { callbackUrl, error } = await searchParams;
  const origin = new URL(process.env.NEXTAUTH_URL ?? "http://localhost:3000").origin;

  return (
    <AuthCard title="Log in or sign up">
      <div className="mt-4">
        <EmailCodeFlow
          callbackUrl={getSafeRedirect(callbackUrl, origin)}
          initialError={error ? (AUTH_ERROR_MESSAGES[error] ?? AUTH_ERROR_DEFAULT) : undefined}
        />
      </div>
    </AuthCard>
  );
}