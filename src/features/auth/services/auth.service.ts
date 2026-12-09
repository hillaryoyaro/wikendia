import "server-only";
import bcrypt from "bcryptjs";

import { prisma } from "@/lib/prisma";
import { SALT_ROUNDS } from "../constants";
import type { RegisterInput } from "../schemas/auth.schema";

export class EmailTakenError extends Error {
  constructor() {
    super("An account with this email already exists.");
    this.name = "EmailTakenError";
  }
}

export async function findUserByEmail(email: string) {
  return prisma.user.findUnique({
    where: { email: email.trim().toLowerCase() },
  });
}

export async function createUser(data: Omit<RegisterInput, "confirmPassword">) {
  const hashedPassword = await bcrypt.hash(data.password, SALT_ROUNDS);

  try {
    return await prisma.user.create({
      data: {
        name: data.name.trim(),
        email: data.email.trim().toLowerCase(),
        hashedPassword,
      },
    });
  } catch (error) {
    // P2002 = unique constraint (also covers two simultaneous sign-ups)
    if (typeof error === "object" && error !== null && "code" in error && error.code === "P2002") {
      throw new EmailTakenError();
    }
    throw error;
  }
}

// Used by NextAuth authorize(). Returns the user, or null on any failure.
export async function verifyCredentials(email: string, password: string) {
  const user = await findUserByEmail(email);
  if (!user?.hashedPassword) return null; // Google-only accounts have no password

  const ok = await bcrypt.compare(password, user.hashedPassword);
  return ok ? user : null;
}