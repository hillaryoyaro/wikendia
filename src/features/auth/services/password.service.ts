import "server-only";

import crypto from "node:crypto";
import bcrypt from "bcryptjs";

import { prisma } from "@/lib/prisma";
import { RESET_TOKEN_EXPIRY_MINUTES, SALT_ROUNDS } from "../constants";

const hashToken = (token: string) =>
  crypto.createHash("sha256").update(token).digest("hex");

export async function createPasswordResetToken(userId: string) {
  const token = crypto.randomBytes(32).toString("hex");
  const expiresAt = new Date(Date.now() + RESET_TOKEN_EXPIRY_MINUTES * 60 * 1000);

  await prisma.$transaction([
    prisma.passwordResetToken.deleteMany({ where: { userId } }),
    prisma.passwordResetToken.create({
      data: { userId, tokenHash: hashToken(token), expiresAt },
    }),
  ]);

  return token; // only the hash is stored
}

export async function resetUserPassword(token: string, newPassword: string) {
  const tokenHash = hashToken(token);
  const hashedPassword = await bcrypt.hash(newPassword, SALT_ROUNDS);

  return prisma.$transaction(async (tx) => {
    // Deleting is the "use once" step: only one request can win this.
    const record = await tx.passwordResetToken.findUnique({ where: { tokenHash } });
    if (!record || record.expiresAt.getTime() <= Date.now()) return false;

    const deleted = await tx.passwordResetToken.deleteMany({
      where: { id: record.id, expiresAt: { gt: new Date() } },
    });
    if (deleted.count !== 1) return false;

    await tx.user.update({
      where: { id: record.userId },
      data: { hashedPassword },
    });
    return true;
  });
}