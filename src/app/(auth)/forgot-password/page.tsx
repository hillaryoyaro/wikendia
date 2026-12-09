import { AuthCard } from "@/features/auth/components/auth-card";
import { ForgotPasswordForm } from "@/features/auth/components/forgot-password-form";

export default function ForgotPasswordPage() {
  return (
    <AuthCard
      title="Forgot your password?"
      subtitle="Enter your email and we'll send you a reset link."
      footerText="Remembered it?"
      footerLinkLabel="Back to log in"
      footerHref="/login"
    >
      <ForgotPasswordForm />
    </AuthCard>
  );
}