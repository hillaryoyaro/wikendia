"use client";

import { Fragment, useState } from "react";
import Link from "next/link";
import { signOut } from "next-auth/react";
import { Menu } from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { getUserMenuSections, type MenuEntry } from "@/config/navigation.config";
import type { AuthUser } from "@/features/auth/types";
import { UserAvatar } from "./user-avatar";

/* ========================= SHARED STYLES ========================= */

const TRIGGER_CLASS =
  "inline-flex items-center gap-3 rounded-full border border-ink-200 bg-surface py-1.5 pl-3.5 pr-1.5 text-ink-700 transition hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/30";

const ROW_BASE = "w-full cursor-pointer text-left text-sm transition";

const weight = (entry: MenuEntry) =>
  entry.type === "link" && entry.strong
    ? "font-semibold text-ink-900"
    : "font-normal text-ink-700";

const handleSignOut = () => signOut({ callbackUrl: "/" });

/* ========================= SHARED PIECES ========================= */

const TriggerContent = ({ user }: { user: AuthUser | null }) => (
  <>
    <Menu className="h-4 w-4" aria-hidden="true" />
    <UserAvatar user={user} className="h-8 w-8" />
  </>
);

const Identity = ({ user }: { user: AuthUser }) => (
  <div className="flex items-center gap-3">
    <UserAvatar user={user} className="h-11 w-11" />
    <div className="min-w-0">
      <p className="truncate text-sm font-semibold text-ink-900">{user.name ?? "My account"}</p>
      <p className="truncate text-xs text-ink-500">{user.email}</p>
    </div>
  </div>
);

/* ========================= MAIN ========================= */

export const UserMenu = ({ user }: { user: AuthUser | null }) => {
  const [sheetOpen, setSheetOpen] = useState(false);
  const sections = getUserMenuSections(user);

  return (
    <div className="flex items-center">
      {/* ---------- DESKTOP: dropdown ---------- */}
      <div className="hidden md:block">
        <DropdownMenu>
          <DropdownMenuTrigger
            render={<button type="button" aria-label="Open account menu" className={TRIGGER_CLASS} />}
          >
            <TriggerContent user={user} />
          </DropdownMenuTrigger>

          <DropdownMenuContent
            align="end"
            sideOffset={10}
            className="w-64 rounded-2xl border border-ink-200 bg-surface py-2 shadow-xl"
          >
            {user && (
              <>
                <div className="px-4 py-3">
                  <Identity user={user} />
                </div>
                <DropdownMenuSeparator />
              </>
            )}

            {sections.map((section, index) => (
              <Fragment key={index}>
                {index > 0 && <DropdownMenuSeparator />}

                {section.map((entry) =>
                  entry.type === "link" ? (
                    <DropdownMenuItem
                      key={entry.href}
                      render={<Link href={entry.href} />}
                      className={`${ROW_BASE} rounded-none px-4 py-2.5 hover:bg-ink-100 ${weight(entry)}`}
                    >
                      {entry.label}
                    </DropdownMenuItem>
                  ) : (
                    <DropdownMenuItem
                      key={entry.label}
                      onClick={handleSignOut}
                      className={`${ROW_BASE} rounded-none px-4 py-2.5 hover:bg-ink-100 ${weight(entry)}`}
                    >
                      {entry.label}
                    </DropdownMenuItem>
                  )
                )}
              </Fragment>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* ---------- MOBILE: sheet ---------- */}
      <div className="md:hidden">
        <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
          <SheetTrigger
            render={<button type="button" aria-label="Open account menu" className={TRIGGER_CLASS} />}
          >
            <TriggerContent user={user} />
          </SheetTrigger>

          <SheetContent side="right" className="w-[320px] bg-surface">
            <SheetHeader className="text-left">
              {user ? (
                <>
                  <SheetTitle className="sr-only">Account menu</SheetTitle>
                  <SheetDescription className="sr-only">
                    Signed in as {user.email}
                  </SheetDescription>
                  <Identity user={user} />
                </>
              ) : (
                <>
                  <SheetTitle>Welcome to Wikendia</SheetTitle>
                  <SheetDescription>Log in or create an account to continue.</SheetDescription>
                </>
              )}
            </SheetHeader>

            <nav className="mt-6 flex flex-col">
              {sections.map((section, index) => (
                <Fragment key={index}>
                  {index > 0 && <div className="my-2 border-t border-ink-200" />}

                  {section.map((entry) =>
                    entry.type === "link" ? (
                      <Link
                        key={entry.href}
                        href={entry.href}
                        onClick={() => setSheetOpen(false)}
                        className={`${ROW_BASE} rounded-xl px-4 py-3 hover:bg-ink-100 ${weight(entry)}`}
                      >
                        {entry.label}
                      </Link>
                    ) : (
                      <button
                        key={entry.label}
                        type="button"
                        onClick={handleSignOut}
                        className={`${ROW_BASE} rounded-xl px-4 py-3 hover:bg-ink-100 ${weight(entry)}`}
                      >
                        {entry.label}
                      </button>
                    )
                  )}
                </Fragment>
              ))}
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </div>
  );
};