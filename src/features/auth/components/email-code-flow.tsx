
"use client";

import {
  useId,
  useState,
  type ButtonHTMLAttributes,
  type FormEvent,
  type ReactNode,
} from "react";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";

import { checkLoginCode, sendLoginCode } from "../actions/email-code";
import {
  AUTH_ERROR_DEFAULT,
  CODE_LENGTH,
  CODE_RESEND_COOLDOWN_SECONDS,
  NEW_USER_REDIRECT,
  REQUIRE_FIRST_NAME,
} from "../constants";
import { useCooldown } from "../hooks/use-cooldown";
import { profileSchema, type ProfileInput } from "../schemas/auth.schema";
import { normalizeCode, sanitizeCodeInput } from "../utils/code";
import { AuthAlert } from "./auth-alert";
import { AuthDivider } from "./auth-divider";
import { AuthField } from "./auth-field";
import { AuthLogo } from "./auth-logo";
import { AuthSubmitButton } from "./auth-submit-button";
import { GoogleButton } from "./google-button";

type Step = "email" | "code" | "profile";

type EmailCodeFlowProps = {
  callbackUrl?: string;
  initialError?: string;
  onDone?: () => void;
};

// Read before any await: React clears event.currentTarget afterwards.
const readField = (event: FormEvent<HTMLFormElement>, name: string) =>
  String(new FormData(event.currentTarget).get(name) ?? "").trim();

const StepHeader = ({ title, description }: { title: string; description: string }) => (
  <div>
    <h2 className="text-xl font-bold text-ink-900 text-center">{title}</h2>
    <p className="mt-1 text-sm text-ink-600">{description}</p>
  </div>
);

const LinkButton = (props: ButtonHTMLAttributes<HTMLButtonElement>) => (
  <button
    type="button"
    {...props}
    className="wikendia-auth__link text-sm font-medium text-brand-600 hover:underline disabled:cursor-not-allowed disabled:text-ink-400 disabled:no-underline"
  />
);

export const EmailCodeFlow = ({
  callbackUrl = "/",
  initialError,
  onDone,
}: EmailCodeFlowProps) => {
  const router = useRouter();
  const uid = useId();

  const [step, setStep] = useState<Step>("email");
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(initialError ?? null);
  const [notice, setNotice] = useState<string | null>(null);
  const [firstNameErrors, setFirstNameErrors] = useState<string[] | undefined>();
  const [cooldown, setCooldown] = useCooldown();

  // Shared wrapper: pending flag, cleared messages and a safe fallback error.
  const run = async (task: () => Promise<void>) => {
    setPending(true);
    setError(null);
    setNotice(null);
    setFirstNameErrors(undefined);
    try {
      await task();
    } catch {
      setError(AUTH_ERROR_DEFAULT);
    } finally {
      setPending(false);
    }
  };

  const requestCode = (target: string) =>
    run(async () => {
      const result = await sendLoginCode(target);

      // A real failure stays on this step. "Wait N seconds" means a code was just sent.
      if (!result.success && !result.retryAfter) {
        setError(result.message);
        return;
      }

      setEmail(target);
      setCode("");
      setCooldown(
        result.success
          ? CODE_RESEND_COOLDOWN_SECONDS
          : (result.retryAfter ?? CODE_RESEND_COOLDOWN_SECONDS)
      );
      setNotice(
        result.success
          ? `We sent a code to ${target}.`
          : "We already sent you a code a moment ago. Check your inbox."
      );
      setStep("code");
    });

  // The profile is only passed when a new account is created with a first name.
  const finishSignIn = async (
    verifiedCode: string,
    isNewUser: boolean,
    profile?: ProfileInput
  ) => {
    const result = await signIn("email-code", {
      email,
      code: verifiedCode,
      firstName: profile?.firstName ?? "",
      redirect: false,
    });

    if (result?.error) {
      setError("We couldn't finish signing you in. Request a new code and try again.");
      return;
    }

    onDone?.();
    router.push(isNewUser ? (NEW_USER_REDIRECT ?? callbackUrl) : callbackUrl);
    router.refresh(); // re-runs the server Navbar so the menu shows the new user
  };

  const handleEmail = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    return requestCode(readField(event, "email").toLowerCase());
  };

  const handleCode = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const value = normalizeCode(readField(event, "code"));

    return run(async () => {
      const result = await checkLoginCode(email, value);
      if (!result.success) {
        setError(result.message);
        return;
      }

      setCode(value);

      if (result.isNewUser && REQUIRE_FIRST_NAME) {
        setStep("profile");
        return;
      }
      await finishSignIn(value, result.isNewUser);
    });
  };

  const handleProfile = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const parsed = profileSchema.safeParse({ firstName: readField(event, "firstName") });
    if (!parsed.success) {
      setFirstNameErrors(parsed.error.flatten().fieldErrors.firstName);
      return;
    }

    return run(() => finishSignIn(code, true, parsed.data));
  };

  const restart = () => {
    setStep("email");
    setCode("");
    setError(null);
    setNotice(null);
    setFirstNameErrors(undefined);
  };

  const alerts = (
    <>
      {error && <AuthAlert>{error}</AuthAlert>}
      {!error && notice && <AuthAlert variant="success">{notice}</AuthAlert>}
    </>
  );

  const renderStep = (): ReactNode => {
    switch (step) {
      /* ---------- STEP 1: email ---------- */
      case "email":
        return (
          <>
            <StepHeader
              title=" Wikendia.com"
              description="Enter your email and we'll send you a code to log in or sign up."
            />

            <form onSubmit={handleEmail} className="mt-5 space-y-4">
              <AuthField
                id={`${uid}-email`}
                name="email"
                label="Email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                defaultValue={email}
              />
              {alerts}
              <AuthSubmitButton pending={pending} pendingLabel="Sending code...">
                Continue
              </AuthSubmitButton>
            </form>

            <AuthDivider />
            <GoogleButton callbackUrl={callbackUrl} />
          </>
        );

      /* ---------- STEP 2: confirm the code (letters and digits) ---------- */
      case "code":
        return (
          <>
            <StepHeader
              title="Confirm your email"
              description={`Enter the ${CODE_LENGTH}-character code we sent to ${email}.`}
            />

            <form onSubmit={handleCode} className="mt-5 space-y-4">
              <AuthField
                id={`${uid}-code`}
                name="code"
                label="Verification code"
                autoComplete="one-time-code"
                autoCapitalize="characters"
                spellCheck={false}
                sanitize={sanitizeCodeInput}
                placeholder="K7M2QX"
                autoFocus
                inputClassName="text-center text-xl uppercase tracking-[0.4em]"
              />
              {alerts}
              <AuthSubmitButton pending={pending} pendingLabel="Checking...">
                Verify
              </AuthSubmitButton>
            </form>

            <div className="mt-4 flex items-center justify-between">
              <LinkButton onClick={() => requestCode(email)} disabled={cooldown > 0 || pending}>
                {cooldown > 0 ? `Resend code in ${cooldown}s` : "Resend code"}
              </LinkButton>
              <LinkButton onClick={restart} disabled={pending}>
                Use a different email
              </LinkButton>
            </div>
          </>
        );

      /* ---------- STEP 3: new accounts only, first name ---------- */
      case "profile":
        return (
          <>
            <StepHeader
              title="Finish signing up"
              description={`${email} is confirmed. What should we call you?`}
            />

            <form onSubmit={handleProfile} className="mt-5 space-y-4">
              <AuthField
                id={`${uid}-first-name`}
                name="firstName"
                label="First name"
                autoComplete="given-name"
                placeholder="Your first name"
                autoFocus
                errors={firstNameErrors}
              />
              {alerts}
              <AuthSubmitButton pending={pending} pendingLabel="Creating your account...">
                Create account
              </AuthSubmitButton>
            </form>

            <div className="mt-4">
              <LinkButton onClick={restart} disabled={pending}>
                Start over
              </LinkButton>
            </div>
          </>
        );
    }
  };

  // key={step}: every step gets brand-new inputs, so values never carry over between steps.
  return (
    <div key={step} className="wikendia-auth">
      <AuthLogo />
      {renderStep()}
    </div>
  );
};
