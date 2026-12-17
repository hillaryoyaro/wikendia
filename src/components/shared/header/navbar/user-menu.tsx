
"use client";

import { Fragment, useState } from "react";
import Link from "next/link";
import { signOut } from "next-auth/react";
import { Menu } from "lucide-react";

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
  type MenuActionId,
  type MenuEntry,
  type MenuSection,
} from "@/config/navigation.config";

import type { AuthUser } from "@/features/auth/types";

import { AuthDialog } from "./auth-dialog";
import { LocaleDialog } from "./locale-dialog";
import { UserAvatar } from "./user-avatar";
import { useHoverMenu } from "./use-hover-menu";
import { offerings } from "@/config/hero.config";

/* =========================================================
   WIKENDIA NAVIGATION STYLES
   ========================================================= */

// White trigger with forest-green icon and gold focus ring.
const TRIGGER_CLASS =
  "inline-flex items-center gap-3 rounded-full border border-ink-200 bg-white py-1.5 pl-3.5 pr-1.5 text-brand-500 transition-all duration-200 hover:border-brand-300 hover:shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 focus-visible:ring-offset-2";

// Shared navigation row.
const ROW_BASE =
  "block w-full cursor-pointer text-left text-sm text-ink-700 transition-colors duration-150 hover:bg-brand-50 hover:text-brand-600 focus-visible:bg-brand-50 focus-visible:outline-none";

// Section divider.
const DIVIDER = "my-2 border-t border-ink-200";

// Strong menu entries.
const weight = (entry: MenuEntry) =>
  entry.strong
    ? "font-semibold text-brand-700"
    : "font-normal text-ink-700";

/* =========================================================
   SHARED COMPONENTS
   ========================================================= */

const TriggerContent = ({ user }: { user: AuthUser | null }) => (
  <>
    <Menu
      className="h-4 w-4 text-brand-600"
      strokeWidth={1.8}
      aria-hidden="true"
    />
    <UserAvatar user={user} className="h-8 w-8" />
  </>
);

const Identity = ({ user }: { user: AuthUser }) => (
  <div className="flex min-w-0 items-center gap-3">
    <UserAvatar user={user} className="h-11 w-11" />

    <div className="min-w-0">
      <p className="truncate text-sm font-semibold text-brand-700">
        {user.name ?? "My account"}
      </p>

      <p className="truncate text-xs text-ink-500">
        {user.email}
      </p>
    </div>
  </div>
);

// Label and optional description.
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

type MenuRowsProps = {
  sections: MenuSection[];
  rowClassName: string;
  role?: "menuitem";
  onNavigate: () => void;
  onAction: (action: MenuActionId) => void;
};

// Shared renderer for desktop and mobile menu entries.
const MenuRows = ({
  sections,
  rowClassName,
  role,
  onNavigate,
  onAction,
}: MenuRowsProps) => (
  <>
    {sections.map((section, index) => (
      <Fragment key={index}>
        {index > 0 && (
          <div className={DIVIDER} role="separator" />
        )}

        {section.map((entry) => {
          const className =
            `${ROW_BASE} ${rowClassName} ${weight(entry)}`;

          return entry.type === "link" ? (
            <Link
              key={entry.label}
              href={entry.href}
              role={role}
              onClick={onNavigate}
              className={className}
            >
              <RowContent entry={entry} />
            </Link>
          ) : (
            <button
              key={entry.label}
              type="button"
              role={role}
              onClick={() => onAction(entry.action)}
              className={className}
            >
              <RowContent entry={entry} />
            </button>
          );
        })}
      </Fragment>
    ))}
  </>
);

/* =========================================================
   MAIN USER MENU
   ========================================================= */

export const UserMenu = ({
  user,
}: {
  user: AuthUser | null;
}) => {
  const [sheetOpen, setSheetOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [localeOpen, setLocaleOpen] = useState(false);

  const menu = useHoverMenu();
  const sections = getUserMenuSections(user);

  // Handle menu actions.
  const runAction = (action: MenuActionId) => {
    setSheetOpen(false);

    if (action === "signOut") {
      void signOut({ callbackUrl: "/" });
    }

    if (action === "openAuth") {
      setAuthOpen(true);
    }

    if (action === "openLocale") {
      setLocaleOpen(true);
    }
  };

  const runDesktopAction = (action: MenuActionId) => {
    menu.close();
    runAction(action);
  };

  return (
    <div className="flex items-center">

      {/* =====================================================
          DESKTOP: HOVER AND CLICK MENU
          ===================================================== */}

      <div
        ref={menu.containerRef}
        {...menu.hoverProps}
        className="relative hidden md:block"
      >
        <button
          type="button"
          aria-label="Open account menu"
          aria-haspopup="menu"
          aria-expanded={menu.open}
          className={TRIGGER_CLASS}
          {...menu.triggerProps}
        >
          <TriggerContent user={user} />
        </button>

        {menu.open && (
          // Invisible bridge prevents the menu closing
          // while moving the pointer from trigger to panel.
          <div className="absolute right-0 top-full z-50 pt-2">
            <div
              role="menu"
              aria-label="Account menu"
              className="max-h-[calc(100dvh-6rem)] w-72 overflow-y-auto rounded-2xl border border-ink-200 bg-white py-2 shadow-xl shadow-brand-900/10"
            >
              {user && (
                <>
                  <div className="bg-brand-50/70 px-4 py-3">
                    <Identity user={user} />
                  </div>

                  <div
                    className={DIVIDER}
                    role="separator"
                  />
                </>
              )}

              <MenuRows
                sections={sections}
                role="menuitem"
                rowClassName="px-4 py-2.5"
                onNavigate={menu.close}
                onAction={runDesktopAction}
              />
            </div>
          </div>
        )}
      </div>

      {/* =====================================================
          MOBILE: SHEET MENU
          ===================================================== */}

      <div className="md:hidden">
        <Sheet
          open={sheetOpen}
          onOpenChange={setSheetOpen}
        >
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

          <SheetContent
            side="right"
            className="w-[320px] overflow-y-auto border-l border-ink-200 bg-white"
          >
            <SheetHeader className="text-left">
              {user ? (
                <>
                  <SheetTitle className="sr-only">
                    Account menu
                  </SheetTitle>

                  <SheetDescription className="sr-only">
                    Signed in as {user.email}
                  </SheetDescription>

                  <Identity user={user} />
                </>
              ) : (
                <>
                  <SheetTitle className="text-brand-700">
                    Welcome to Wikendia
                  </SheetTitle>

                  <SheetDescription>
                    Log in or create an account to continue.
                  </SheetDescription>
                </>
              )}
            </SheetHeader>

            <nav className="mt-6 flex flex-col">
              {/* Offering navigation */}
              {offerings.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setSheetOpen(false)}
                  className={`${ROW_BASE} rounded-xl px-4 py-3 font-normal`}
                >
                  {item.label}
                </Link>
              ))}

              <div className={DIVIDER} />

              {/* Account navigation */}
              <MenuRows
                sections={sections}
                rowClassName="rounded-xl px-4 py-3"
                onNavigate={() => setSheetOpen(false)}
                onAction={runAction}
              />
            </nav>
          </SheetContent>
        </Sheet>
      </div>

      {/* =====================================================
          DIALOGS
          ===================================================== */}

      {!user && (
        <AuthDialog
          open={authOpen}
          onOpenChange={setAuthOpen}
        />
      )}

      <LocaleDialog
        open={localeOpen}
        onOpenChange={setLocaleOpen}
      />
    </div>
  );
};
