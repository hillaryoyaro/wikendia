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
    <header className="sticky top-0 z-40 border-b border-ink-200 bg-surface">
      <div className="mx-auto grid h-20 max-w-7xl grid-cols-[1fr_auto_1fr] items-center gap-4 px-4 sm:px-6">
        {/* Left */}
        <div className="flex items-center justify-start">
          <Logo />
        </div>

        {/* Center: offering tabs on inner pages (the hero shows them on home) */}
        <NavLinks />

        {/* Right */}
        <div className="col-start-3 flex items-center justify-end gap-1">
          <nav aria-label="Shortcuts" className="hidden items-center lg:flex">
              <LocaleButton />
            {links.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-full px-4 py-2 text-sm font-medium text-ink-700 transition hover:bg-ink-100"
              >
                {item.label}
              </Link>
            ))}
          </nav>


          {!user && <SignInButton />}

          <UserMenu user={user} />
        </div>
      </div>
    </header>
  );
}