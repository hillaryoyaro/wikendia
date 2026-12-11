// Letters and digits, without 0/O and 1/I/L, which are easy to misread in an email.
export const CODE_ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
export const CODE_LENGTH = 6;
export const CODE_EXPIRY_MINUTES = 10;
export const CODE_MAX_ATTEMPTS = 5;
export const CODE_RESEND_COOLDOWN_SECONDS = 60;

export const FIRST_NAME_MAX_LENGTH = 50;

// true: new users see a "first name" step. false: the account is created right after the code.
export const REQUIRE_FIRST_NAME: boolean = true;

// Where brand-new accounts land after sign-up. null = back to the page they came from.
export const NEW_USER_REDIRECT: string | null = null;

export const AUTH_ERROR_DEFAULT = "Something went wrong. Please try again.";

// Error codes NextAuth puts in /login?error=...
export const AUTH_ERROR_MESSAGES: Record<string, string> = {
  CredentialsSignin: "That code isn't valid anymore. Request a new one.",
  AccessDenied: "Access was denied. Please try again.",
  OAuthSignin: "Google sign-in couldn't start. Please try again.",
  OAuthCallback: "Google sign-in failed. Please try again.",
  OAuthAccountNotLinked: "Sign in with the method you used originally.",
};