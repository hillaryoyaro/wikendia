import "server-only";

import crypto from "node:crypto";

import { prisma } from "@/lib/prisma";
import { isUniqueViolation } from "@/lib/utils/prisma-errors";
import {
  CODE_ALPHABET,
  CODE_EXPIRY_MINUTES,
  CODE_LENGTH,
  CODE_MAX_ATTEMPTS,
  CODE_RESEND_COOLDOWN_SECONDS,
  REQUIRE_FIRST_NAME,
} from "../constants";
import type { SignInWithCodeInput } from "../schemas/auth.schema";
import { normalizeCode } from "../utils/code";
import { findUserByEmail } from "./auth.service";

/* ========================= HELPERS ========================= */

// Keyed hash: a leaked database row can't be brute-forced offline without the secret.
function hashCode(email: string, code: string) {
  const secret = process.env.NEXTAUTH_SECRET;
  if (!secret) throw new Error("NEXTAUTH_SECRET is not configured.");
  return crypto
    .createHmac("sha256", secret)
    .update(`${email}:${normalizeCode(code)}`)
    .digest("hex");
}

// Random letters and digits. Every code contains at least one letter and one digit.
function generateCode() {
  for (;;) {
    let code = "";
    for (let i = 0; i < CODE_LENGTH; i++) {
      code += CODE_ALPHABET[crypto.randomInt(CODE_ALPHABET.length)];
    }
    if (/[A-Z]/.test(code) && /[0-9]/.test(code)) return code;
  }
}

// Constant-time comparison, so response timing can't leak how many characters matched.
function matches(expectedHex: string, actualHex: string) {
  const expected = Buffer.from(expectedHex, "hex");
  const actual = Buffer.from(actualHex, "hex");
  return expected.length === actual.length && crypto.timingSafeEqual(expected, actual);
}

/* ========================= ISSUE ========================= */

export type IssueResult = { ok: true; code: string } | { ok: false; retryAfter: number };

// Creates (or replaces) the one active code for this email.
export async function issueLoginCode(email: string): Promise<IssueResult> {
  const existing = await prisma.loginCode.findUnique({ where: { email } });

  // Resend cooldown: refuse if a code was sent very recently.
  if (existing) {
    const elapsed = (Date.now() - existing.sentAt.getTime()) / 1000;
    if (elapsed < CODE_RESEND_COOLDOWN_SECONDS) {
      return { ok: false, retryAfter: Math.ceil(CODE_RESEND_COOLDOWN_SECONDS - elapsed) };
    }
  }

  const code = generateCode();
  const data = {
    codeHash: hashCode(email, code), // only the hash is stored
    attempts: 0,
    sentAt: new Date(),
    expiresAt: new Date(Date.now() + CODE_EXPIRY_MINUTES * 60 * 1000),
  };

  await prisma.loginCode.upsert({
    where: { email },
    create: { email, ...data },
    update: data, // a new code replaces the old one and resets the attempts
  });

  return { ok: true, code };
}

// Used when the email couldn't be delivered, so the person can retry immediately.
export async function revokeLoginCode(email: string) {
  await prisma.loginCode.deleteMany({ where: { email } });
}

/* ========================= VERIFY ========================= */

export type VerifyResult =
  | { status: "valid"; id: string }
  | { status: "invalid"; remaining: number }
  | { status: "expired" }
  | { status: "locked" };

// Checks a code WITHOUT using it up. Safe to call more than once.
export async function verifyLoginCode(email: string, code: string): Promise<VerifyResult> {
  const record = await prisma.loginCode.findUnique({ where: { email } });
  if (!record || record.expiresAt.getTime() <= Date.now()) return { status: "expired" };

  // Count the attempt BEFORE comparing, so parallel guesses can't beat the limit.
  const updated = await prisma.loginCode
    .update({
      where: { id: record.id },
      data: { attempts: { increment: 1 } },
      select: { attempts: true },
    })
    .catch(() => null); // row was deleted meanwhile (used or replaced)

  if (!updated) return { status: "expired" };
  if (updated.attempts > CODE_MAX_ATTEMPTS) return { status: "locked" };

  if (!matches(record.codeHash, hashCode(email, code))) {
    return { status: "invalid", remaining: CODE_MAX_ATTEMPTS - updated.attempts };
  }

  // Correct: refund the attempt, because the check step and the sign-in step both verify.
  await prisma.loginCode
    .update({ where: { id: record.id }, data: { attempts: { decrement: 1 } } })
    .catch(() => undefined);

  return { status: "valid", id: record.id };
}

// Verifies and deletes in one go. Only one request can ever win the delete.
async function consumeLoginCode(email: string, code: string) {
  const result = await verifyLoginCode(email, code);
  if (result.status !== "valid") return false;

  const deleted = await prisma.loginCode.deleteMany({ where: { id: result.id } });
  return deleted.count === 1;
}

/* ========================= SIGN IN / SIGN UP ========================= */

// Called by NextAuth's authorize(). Existing user: sign in. New email: create the account.
export async function authenticateWithCode({ email, code, firstName }: SignInWithCodeInput) {
  const existing = await findUserByEmail(email);

  // When names are required, check first so a missing name never burns the code.
  if (!existing && REQUIRE_FIRST_NAME && !firstName) return null;

  // Use the code up. After this line it can never be used again.
  if (!(await consumeLoginCode(email, code))) return null;

  if (existing) {
    if (!existing.emailVerified) {
      await prisma.user.update({
        where: { id: existing.id },
        data: { emailVerified: new Date() },
      });
    }
    return existing;
  }

  try {
    return await prisma.user.create({
      data: {
        email,
        firstName,
        // `name` is what the menu and session display. Falls back to the email's first part.
        name: firstName ?? email.split("@")[0],
        emailVerified: new Date(), // the code proved ownership of this email
      },
    });
  } catch (error) {
    // Two sign-ups for the same email at once: use the account that won.
    if (isUniqueViolation(error)) return findUserByEmail(email);
    throw error;
  }
}