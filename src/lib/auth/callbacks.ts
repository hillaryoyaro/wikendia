import type { NextAuthOptions } from "next-auth";

export const callbacks: NextAuthOptions["callbacks"] = {
  async jwt({ token, user }) {
    if (user) {
      token.id = user.id;
      token.role = (user as { role?: string }).role;
    }
    return token;
  },
  async session({ session, token }) {
    if (session.user) {
      (session.user as typeof session.user & { id: string }).id = token.id as string;
      (session.user as typeof session.user & { role?: string }).role = token.role as string | undefined;
    }
    return session;
  },
};