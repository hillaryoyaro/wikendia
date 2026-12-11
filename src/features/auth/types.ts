// The single "who is logged in" shape, used by session.ts, navbar and user-menu.
export type AuthUser = {
  id: string;
  name: string | null;
  email: string;
  image: string | null;
  isHost: boolean;
};

export type SendCodeResult =
  | { success: true }
  | { success: false; message: string; retryAfter?: number };

export type CheckCodeResult =
  | { success: true; isNewUser: boolean }
  | { success: false; message: string };