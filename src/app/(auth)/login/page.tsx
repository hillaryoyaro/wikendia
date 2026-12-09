import { Suspense } from "react";

import { AuthCard } from "@/features/auth/components/auth-card";
import { LoginForm } from "@/features/auth/components/login-form";

export default function LoginPage() {
  return (
    <AuthCard
      title="Log in"
      footerText="New to Wikendia?"
      footerLinkLabel="Create an account"
      footerHref="/register"
    >
      <Suspense>
        <LoginForm />
      </Suspense>
    </AuthCard>
  );
}