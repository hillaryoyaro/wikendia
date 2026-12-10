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
import {
  getUserMenuSections,
  mainNavigation,
  type MenuActionId,
  type MenuEntry,
} from "@/config/navigation.config";
import type { AuthUser } from "@/features/auth/types";
import { AuthDialog } from "./auth-dialog";
import { LocaleDialog } from "./locale-dialog";
import { UserAvatar } from "./user-avatar";

/* ========================= SHARED STYLES ========================= */

const TRIGGER_CLASS =
  "inline-flex items-center gap-3 rounded-full border border-ink-200 bg-surface py-1.5 pl-3.5 pr-1.5 text-ink-700 transition hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/30";

const ROW_BASE = "w-full cursor-pointer text-left text-sm transition hover:bg-ink-100";

const weight = (entry: MenuEntry) =>
  entry.strong ? "font-semibold text-ink-900" : "font-normal text-ink-700";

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
      <p className="truncate text-sm font-semibold text-ink-900">
        {user.name ?? "My account"}
      </p>
      <p className="truncate text-xs text-ink-500">{user.email}</p>
    </div>
  </div>
);

// Label plus the optional grey description line (used by "Become a host").
const RowContent = ({ entry }: { entry: MenuEntry }) => (
  <span className="flex min-w-0 flex-col text-left">
    <span>{entry.label}</span>
    {entry.description && (
      <span className="mt-0.5 text-xs font-normal text-ink-500">
        {entry.description}
      </span>
    )}
  </span>
);

/* ========================= MAIN ========================= */

export const UserMenu = ({ user }: { user: AuthUser | null }) => {
  const [sheetOpen, setSheetOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [localeOpen, setLocaleOpen] = useState(false);

  const sections = getUserMenuSections(user);

  // Every action row in the menu ends up here.
  const runAction = (action: MenuActionId) => {
    setSheetOpen(false);
    if (action === "signOut") void signOut({ callbackUrl: "/" });
    if (action === "openAuth") setAuthOpen(true);
    if (action === "openLocale") setLocaleOpen(true);
  };

  return (
    <div className="flex items-center">
      {/* ---------- DESKTOP: dropdown ---------- */}
      <div className="hidden md:block">
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <button
                type="button"
                aria-label="Open account menu"
                className={TRIGGER_CLASS}
              />
            }
          >
            <TriggerContent user={user} />
          </DropdownMenuTrigger>

          <DropdownMenuContent
            align="end"
            sideOffset={10}
            className="w-72 rounded-2xl border border-ink-200 bg-surface py-2 shadow-xl"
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
                      key={entry.label}
                      render={<Link href={entry.href} />}
                      className={`${ROW_BASE} rounded-none px-4 py-2.5 ${weight(entry)}`}
                    >
                      <RowContent entry={entry} />
                    </DropdownMenuItem>
                  ) : (
                    <DropdownMenuItem
                      key={entry.label}
                      onClick={() => runAction(entry.action)}
                      className={`${ROW_BASE} rounded-none px-4 py-2.5 ${weight(entry)}`}
                    >
                      <RowContent entry={entry} />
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
            render={
              <button
                type="button"
                aria-label="Open account menu"
                className={TRIGGER_CLASS}
              />
            }
          >
            <TriggerContent user={user} />
          </SheetTrigger>

          <SheetContent side="right" className="w-[320px] overflow-y-auto bg-surface">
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
                  <SheetDescription>
                    Log in or create an account to continue.
                  </SheetDescription>
                </>
              )}
            </SheetHeader>

            <nav className="mt-6 flex flex-col">
              {/* The centered nav is hidden on small screens, so list it here */}
              {mainNavigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setSheetOpen(false)}
                  className={`${ROW_BASE} rounded-xl px-4 py-3 font-normal text-ink-700`}
                >
                  {item.label}
                </Link>
              ))}

              <div className="my-2 border-t border-ink-200" />

              {sections.map((section, index) => (
                <Fragment key={index}>
                  {index > 0 && <div className="my-2 border-t border-ink-200" />}

                  {section.map((entry) =>
                    entry.type === "link" ? (
                      <Link
                        key={entry.label}
                        href={entry.href}
                        onClick={() => setSheetOpen(false)}
                        className={`${ROW_BASE} rounded-xl px-4 py-3 ${weight(entry)}`}
                      >
                        <RowContent entry={entry} />
                      </Link>
                    ) : (
                      <button
                        key={entry.label}
                        type="button"
                        onClick={() => runAction(entry.action)}
                        className={`${ROW_BASE} rounded-xl px-4 py-3 ${weight(entry)}`}
                      >
                        <RowContent entry={entry} />
                      </button>
                    )
                  )}
                </Fragment>
              ))}
            </nav>
          </SheetContent>
        </Sheet>
      </div>

      {/* Dialogs live outside the dropdown and sheet so they stay mounted when those close */}
      {!user && <AuthDialog open={authOpen} onOpenChange={setAuthOpen} />}
      <LocaleDialog open={localeOpen} onOpenChange={setLocaleOpen} />
    </div>
  );
};