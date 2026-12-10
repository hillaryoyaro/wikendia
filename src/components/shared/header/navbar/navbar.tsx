import Link from "next/link";

import { hostCta } from "@/config/navigation.config";
import { getCurrentUser } from "@/lib/auth/session";

import { LocaleButton } from "./locale-button";
import { Logo } from "./logo";
import { NavLinks } from "./nav-links";
import { SignInButton } from "./sign-in-button";
import { UserMenu } from "./user-menu";

export async function Navbar() {
  const user = await getCurrentUser();

  return (
    <header className="sticky top-0 z-40 border-b border-ink-200 bg-surface">
      <div className="mx-auto grid h-20 max-w-7xl grid-cols-[1fr_auto_1fr] items-center gap-4 px-4 sm:px-6">
        {/* Left */}
        <div className="flex items-center justify-start">
          <Logo />
        </div>

        {/* Center */}
        <NavLinks />

        {/* Right: host link, language and currency, sign in, profile menu */}
        <div className="col-start-3 flex items-center justify-end gap-1">
          <Link
            href={hostCta.href}
            className="hidden rounded-full px-4 py-2 text-sm font-medium text-ink-700 transition hover:bg-ink-100 lg:block"
          >
            {user?.isHost ? hostCta.hostLabel : hostCta.label}
          </Link>

          <LocaleButton />

          {!user && <SignInButton />}

          <UserMenu user={user} />
        </div>
      </div>
    </header>
  );
}