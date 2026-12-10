import { UserCircle } from "lucide-react";

import type { AuthUser } from "@/features/auth/types";

type UserAvatarProps = {
  user: Pick<AuthUser, "name" | "email" | "image"> | null;
  className?: string;
};

function getInitials(name?: string | null, email?: string | null) {
  const source = name?.trim() || email?.trim() || "?";
  return source
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

export const UserAvatar = ({ user, className = "h-8 w-8" }: UserAvatarProps) => {
  if (!user) {
    return (
      <UserCircle
        className={`${className} shrink-0 text-ink-400`}
        strokeWidth={1.25}
        aria-hidden="true"
      />
    );
  }

  if (user.image) {
    return (
      // Plain <img> avoids configuring remotePatterns for Google avatars.
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={user.image}
        alt=""
        referrerPolicy="no-referrer"
        className={`${className} shrink-0 rounded-full object-cover`}
      />
    );
  }

  return (
    <span
      aria-hidden="true"
      className={`${className} inline-flex shrink-0 items-center justify-center rounded-full bg-ink-800 text-xs font-semibold text-white`}
    >
      {getInitials(user.name, user.email)}
    </span>
  );
};