
import Link from "next/link";

import { getHeaderLinks } from "@/config/navigation.config";
import { getCurrentUser } from "@/lib/auth/session";

import { LocaleButton } from "./locale-button";
import { Logo } from "./logo";
import { NavLinks } from "./nav-links";
import { SignInButton } from "./sign-in-button";
import { UserMenu } from "./user-menu";

export async function Navbar() {
  const user = await getCurrentUser();
  const links = getHeaderLinks(user);

  return (
    <header className="sticky top-0 z-40 border-b border-ink-200 bg-surface/95 backdrop-blur">
      <div
        className="
          mx-auto grid h-16 max-w-7xl
          grid-cols-[1fr_auto_1fr]
          items-center gap-2
          px-4
          sm:h-[68px] sm:px-6
          lg:h-[72px] lg:gap-4 lg:px-8
        "
      >
        {/* Left: Brand */}
        <div className="flex min-w-0 items-center justify-start">
          <Logo />
        </div>

        {/* Center: Offering navigation */}
        <NavLinks />

        {/* Right: Shortcuts and account */}
        <div className="col-start-3 flex items-center justify-end gap-1">
          <nav
            aria-label="Shortcuts"
            className="hidden items-center gap-1 lg:flex"
          >
            {links.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="
                  rounded-full px-3 py-2
                  text-sm font-medium text-ink-700
                  transition-colors
                  hover:bg-brand-200 hover:text-ink-900
                  lg:px-4
                "
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-1">
            <LocaleButton />

            {!user && <SignInButton />}

            <UserMenu user={user} />
          </div>
        </div>
      </div>
    </header>
  );
}
