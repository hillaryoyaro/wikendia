import { cache } from "react";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth/next";

import { authOptions } from "@/lib/auth/config";
import { prisma } from "@/lib/prisma";
import type { AuthUser } from "@/features/auth/types";

// cache() means the navbar and the page share one DB lookup per request.
export const getCurrentUser = cache(async (): Promise<AuthUser | null> => {
  let session;
  try {
    session = await getServerSession(authOptions);
  } catch {
    return null;
  }
  if (!session?.user?.email) return null;

  const user = await prisma.user.findUnique({
    where: { email: session.user.email },
    select: {
      id: true,
      name: true,
      email: true,
      image: true,
      _count: { select: { listings: true } },
    },
  });
  if (!user?.email) return null;

  return {
    id: user.id,
    name: user.name,
    email: user.email,
    image: user.image,
    isHost: user._count.listings > 0,
  };
});

export async function requireUser() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  return user;
}