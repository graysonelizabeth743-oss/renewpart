"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, ArrowLeftRight, Send, CreditCard, User } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

/**
 * components/user/BottomNav.jsx
 * Mobile-only bottom tab bar (Home / Activity / Transfer / Cards /
 * Account) — a floating "pill" bar rather than an edge-to-edge strip,
 * with an elevated gradient FAB for the primary "Transfer" action and
 * soft filled backgrounds (instead of a bare dot) marking the active
 * tab, styled after the gradient brand system used on the auth pages.
 *
 * Desktop keeps the existing left sidebar (components/user/Navbar.jsx)
 * entirely as-is — this renders nothing at md and above.
 *
 * Rendered once from app/dashboard/user/layout.js, alongside the
 * existing top bar, so it appears on every user dashboard page.
 *
 * iOS/Android notes:
 * - Fixed to the bottom in normal position (not inside a scrolling
 *   container) so it never gets clipped or double-scrolls.
 * - Floats above the edge with its own margin, and that margin is
 *   `max(0.75rem, env(safe-area-inset-bottom))` so it clears the
 *   iPhone home-indicator on notched devices without leaving an
 *   oversized gap on devices with no safe-area inset (incl. Android).
 * - Touch targets are all ≥44px tall (Apple HIG / Material minimum)
 *   and use `active:` press states instead of `hover:`, since hover
 *   has no meaning on a touchscreen and can otherwise leave a tab
 *   looking "stuck" highlighted after a tap.
 * - `WebkitTapHighlightColor: transparent` removes the gray flash
 *   Android/iOS Chrome/Safari apply to tapped links by default, which
 *   otherwise looks broken against these rounded custom tap states.
 */

const TAP_STYLE = { WebkitTapHighlightColor: "transparent" };
const FLOAT_STYLE = {
  marginBottom: "max(0.75rem, env(safe-area-inset-bottom))",
};

const TABS = [
  {
    key: "home",
    label: "Home",
    href: "/dashboard/user",
    icon: Home,
    isActive: (path) => path === "/dashboard/user",
  },
  {
    key: "activity",
    label: "Activity",
    href: "/dashboard/user/accounts",
    icon: ArrowLeftRight,
    isActive: (path) => path.startsWith("/dashboard/user/accounts"),
  },
  {
    key: "transfer",
    label: "Transfer",
    href: "/dashboard/user/transfer",
    icon: Send,
    primary: true,
    isActive: (path) => path.startsWith("/dashboard/user/transfer"),
  },
  {
    key: "cards",
    label: "Cards",
    href: "/dashboard/user/cards/debit",
    icon: CreditCard,
    isActive: (path) => path.startsWith("/dashboard/user/cards"),
  },
  {
    key: "account",
    label: "Account",
    href: "/dashboard/user/settings",
    icon: User,
    isAccount: true,
    isActive: (path) => path.startsWith("/dashboard/user/settings"),
  },
];

function getInitials(name) {
  if (!name) return "";
  const parts = name.trim().split(/\s+/);
  return parts
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? "")
    .join("");
}

function StandardTab({ tab, active }) {
  const Icon = tab.icon;
  return (
    <Link
      href={tab.href}
      aria-current={active ? "page" : undefined}
      style={TAP_STYLE}
      className="flex min-w-[52px] flex-1 flex-col items-center justify-center gap-0.5 py-1.5 active:scale-95 transition-transform"
    >
      <span
        className={`flex h-9 w-9 items-center justify-center rounded-xl transition-colors ${
          active ? "bg-blue-600/10" : "bg-transparent"
        }`}
      >
        <Icon
          className={`h-5 w-5 ${active ? "text-blue-600" : "text-slate-400"}`}
          strokeWidth={active ? 2.4 : 2}
          aria-hidden="true"
        />
      </span>
      <span
        className={`text-[10px] leading-none ${
          active ? "font-bold text-blue-600" : "font-medium text-slate-400"
        }`}
      >
        {tab.label}
      </span>
    </Link>
  );
}

function AccountTab({ tab, active, avatarUrl, name }) {
  const initials = getInitials(name);
  return (
    <Link
      href={tab.href}
      aria-current={active ? "page" : undefined}
      style={TAP_STYLE}
      className="flex min-w-[52px] flex-1 flex-col items-center justify-center gap-0.5 py-1.5 active:scale-95 transition-transform"
    >
      <span
        className={`flex h-9 w-9 items-center justify-center rounded-xl transition-colors ${
          active ? "bg-blue-600/10" : "bg-transparent"
        }`}
      >
        {avatarUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={avatarUrl}
            alt=""
            className={`h-6 w-6 rounded-full object-cover ring-2 ${
              active ? "ring-blue-600" : "ring-transparent"
            }`}
          />
        ) : initials ? (
          <span
            className={`flex h-6 w-6 items-center justify-center rounded-full text-[9px] font-bold ${
              active
                ? "bg-blue-600 text-white"
                : "bg-slate-200 text-slate-500"
            }`}
          >
            {initials}
          </span>
        ) : (
          <User
            className={`h-5 w-5 ${active ? "text-blue-600" : "text-slate-400"}`}
            strokeWidth={active ? 2.4 : 2}
            aria-hidden="true"
          />
        )}
      </span>
      <span
        className={`text-[10px] leading-none ${
          active ? "font-bold text-blue-600" : "font-medium text-slate-400"
        }`}
      >
        {tab.label}
      </span>
    </Link>
  );
}

function PrimaryTab({ tab, active }) {
  const Icon = tab.icon;
  return (
    <Link
      href={tab.href}
      aria-current={active ? "page" : undefined}
      style={TAP_STYLE}
      className="relative flex min-w-[56px] flex-1 flex-col items-center justify-center gap-1 active:scale-95 transition-transform"
    >
      <span
        className={`-mt-8 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0F172A] via-[#1E3A8A] to-blue-600 shadow-lg shadow-blue-900/30 ring-4 ring-white transition-transform ${
          active ? "scale-105" : ""
        }`}
      >
        <Icon className="h-5.5 w-5.5 text-white" aria-hidden="true" />
      </span>
      <span
        className={`text-[10px] leading-none ${
          active ? "font-bold text-blue-600" : "font-medium text-slate-500"
        }`}
      >
        {tab.label}
      </span>
    </Link>
  );
}

export default function BottomNav() {
  const pathname = usePathname();
  const { profile } = useAuth();

  return (
    <nav
      aria-label="Primary"
      style={FLOAT_STYLE}
      className="print:hidden md:hidden fixed inset-x-0 bottom-0 z-30 px-3"
    >
      <div className="mx-auto flex max-w-lg items-end justify-around rounded-3xl border border-slate-200/80 bg-white/90 px-1.5 pt-2 pb-1.5 shadow-[0_8px_30px_-6px_rgba(15,23,42,0.18)] backdrop-blur-xl">
        {TABS.map((tab) => {
          const active = tab.isActive(pathname);
          if (tab.primary) {
            return <PrimaryTab key={tab.key} tab={tab} active={active} />;
          }
          if (tab.isAccount) {
            return (
              <AccountTab
                key={tab.key}
                tab={tab}
                active={active}
                avatarUrl={profile?.avatarUrl}
                name={profile?.name}
              />
            );
          }
          return <StandardTab key={tab.key} tab={tab} active={active} />;
        })}
      </div>
    </nav>
  );
}
