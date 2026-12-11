import type { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";
import { PrismaAdapter } from "@next-auth/prisma-adapter";

import { signInWithCodeSchema } from "@/features/auth/schemas/auth.schema";
import { authenticateWithCode } from "@/features/auth/services/login-code.service";
import { prisma } from "@/lib/prisma";

export const authOptions: NextAuthOptions = {
  adapter: PrismaAdapter(prisma),
  session: { strategy: "jwt" }, // required for credentials-style providers
  pages: { signIn: "/login", error: "/login" },

  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
      // Safe here: Google verifies emails, and every other sign-in path proves
      // email ownership with a code. There is no password login left to hijack.
      allowDangerousEmailAccountLinking: true,
    }),

    CredentialsProvider({
      id: "email-code",
      name: "Email code",
      credentials: {
        email: { label: "Email", type: "email" },
        code: { label: "Code", type: "text" },
        firstName: { label: "First name", type: "text" },
      },
      async authorize(credentials) {
        const parsed = signInWithCodeSchema.safeParse({
          email: credentials?.email,
          code: credentials?.code,
          firstName: credentials?.firstName?.trim() || undefined,
        });
        if (!parsed.success) return null;

        try {
          const user = await authenticateWithCode(parsed.data);
          if (!user) return null;

          return { id: user.id, name: user.name, email: user.email, image: user.image };
        } catch (error) {
          console.error("[auth] email-code sign-in failed:", error);
          return null;
        }
      },
    }),
  ],

  events: {
    // Fires only for accounts the adapter creates (Google). Code sign-ups
    // create their own user with the first name the person typed.
    async createUser({ user }) {
      try {
        const firstName = user.name?.trim().split(/\s+/)[0];
        if (firstName) {
          await prisma.user.update({ where: { id: user.id }, data: { firstName } });
        }
      } catch (error) {
        console.error("[auth] could not set up Google profile:", error);
      }
    },
  },

  callbacks: {
    async jwt({ token, user }) {
      if (user) token.id = user.id;
      return token;
    },
    async session({ session, token }) {
      if (session.user && token.id) session.user.id = token.id as string;
      return session;
    },
  },
};