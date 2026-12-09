export type AuthErrors = Partial<
  Record<"name" | "email" | "password" | "confirmPassword" | "token", string[]>
>;

// One state shape for every auth server action.
export type AuthActionState = {
  success: boolean;
  errors: AuthErrors;
  message?: string;
  // Echoed back so the form doesn't wipe what the user typed after an error.
  values?: { name?: string; email?: string };
};

// The single "who is logged in" shape, used by session.ts, navbar and user-menu.
export type AuthUser = {
  id: string;
  name: string | null;
  email: string;
  image: string | null;
  isHost: boolean;
};