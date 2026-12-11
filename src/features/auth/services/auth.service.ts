import "server-only";

import { prisma } from "@/lib/prisma";

export const findUserByEmail = (email: string) =>
  prisma.user.findUnique({ where: { email: email.trim().toLowerCase() } });