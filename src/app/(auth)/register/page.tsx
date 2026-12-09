import { AuthCard } from "@/features/auth/components/auth-card";
import { RegisterForm } from "@/features/auth/components/register-form";

export default function RegisterPage() {
  return (
    <AuthCard
      title="Create your account"
      footerText="Already have an account?"
      footerLinkLabel="Log in"
      footerHref="/login"
    >
      <RegisterForm />
    </AuthCard>
  );
}