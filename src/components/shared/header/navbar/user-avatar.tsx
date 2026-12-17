
import { UserCircle } from "lucide-react";

import type { AuthUser } from "@/features/auth/types";

type UserAvatarProps = {
  user: Pick<AuthUser, "name" | "email" | "image"> | null;
  className?: string;
};

function getInitials(
  name?: string | null,
  email?: string | null
) {
  const source = name?.trim() || email?.trim() || "?";

  return source
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

export const UserAvatar = ({
  user,
  className = "h-8 w-8",
}: UserAvatarProps) => {
  // Guest avatar
  if (!user) {
    return (
      <UserCircle
        className={`${className} shrink-0 text-brand-500`}
        strokeWidth={1.5}
        aria-hidden="true"
      />
    );
  }

  // User profile image
  if (user.image) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={user.image}
        alt=""
        referrerPolicy="no-referrer"
        className={`${className} shrink-0 rounded-full border border-brand-100 object-cover`}
      />
    );
  }

  // Initials fallback
  return (
    <span
      aria-hidden="true"
      className={`${className} inline-flex shrink-0 items-center justify-center rounded-full bg-brand-700 text-xs font-semibold tracking-wide text-white ring-2 ring-white`}
    >
      {getInitials(user.name, user.email)}
    </span>
  );
};
