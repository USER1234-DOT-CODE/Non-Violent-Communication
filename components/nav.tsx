"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { APP_NAME } from "@/lib/site";
import { useAgeMode, type AgeMode } from "@/lib/age-mode";
import { GatedLink, ParentGate } from "./parent-gate";

const TABS = [
  { href: "/", label: "Today", emoji: "🏠" },
  { href: "/path", label: "Path", emoji: "🗺️" },
  { href: "/practice", label: "Practice", emoji: "💬", hideForKids: true },
  { href: "/kids", label: "Kids", emoji: "🦉", kidsOnly: true },
  { href: "/review", label: "Review", emoji: "🔁" },
  { href: "/reference", label: "Look up", emoji: "📚" },
];

export function TopBar() {
  const { ageMode, setAgeMode } = useAgeMode();
  const [pending, setPending] = useState<AgeMode | null>(null);
  const isKid = ageMode === "kid";

  const choose = (m: AgeMode) => {
    // Leaving kid mode is a boundary, so a grown-up confirms it.
    if (isKid && m !== "kid") setPending(m);
    else setAgeMode(m);
  };

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-background/90 backdrop-blur">
      <div className="mx-auto flex max-w-3xl items-center justify-between gap-2 px-4 py-2">
        <Link href="/" className="flex min-h-11 items-center gap-2 text-lg font-extrabold">
          <span aria-hidden>🌱</span> <span className="hidden min-[400px]:inline">{APP_NAME}</span>
        </Link>
        <div className="flex items-center gap-1.5">
          {/* Same place on every screen: one tap to in-the-moment help. */}
          <Link
            href="/tools"
            className="inline-flex min-h-11 items-center gap-1 rounded-full bg-accent px-3 text-sm font-extrabold text-white hover:opacity-90"
          >
            <span aria-hidden>🆘</span> {isKid ? "Help me" : "Help now"}
          </Link>
          <label className="flex items-center">
            <span className="sr-only">Who is using the app</span>
            <select
              value={ageMode}
              onChange={(e) => choose(e.target.value as AgeMode)}
              className="min-h-11 rounded-lg border border-line bg-surface px-1.5 text-sm font-semibold text-ink"
              aria-label="Who is using the app"
            >
              <option value="kid">Kid</option>
              <option value="teen">Teen</option>
              <option value="adult">Adult</option>
            </select>
          </label>
          <GatedLink
            href="/settings"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full text-xl hover:bg-surface-2"
            reason="Settings are for grown-ups."
          >
            <span aria-hidden>⚙️</span>
            <span className="sr-only">Settings</span>
          </GatedLink>
        </div>
      </div>
      <ParentGate
        open={pending !== null}
        reason="Leaving kid mode needs a grown-up."
        onCancel={() => setPending(null)}
        onPass={() => {
          if (pending) setAgeMode(pending);
          setPending(null);
        }}
      />
    </header>
  );
}

export function BottomNav() {
  const pathname = usePathname();
  const { ageMode } = useAgeMode();
  const tabs = TABS.filter((t) => (ageMode === "kid" ? !t.hideForKids : !t.kidsOnly));
  return (
    <nav className="fixed inset-x-0 bottom-0 z-20 border-t border-line bg-surface/95 backdrop-blur sm:hidden" aria-label="Main">
      <ul className="mx-auto flex max-w-3xl justify-around">
        {tabs.map((t) => {
          const active = t.href === "/" ? pathname === "/" : pathname.startsWith(t.href);
          return (
            <li key={t.href}>
              <Link
                href={t.href}
                aria-current={active ? "page" : undefined}
                className={`flex min-h-14 min-w-14 flex-col items-center justify-center px-2 py-1.5 text-xs font-bold ${active ? "text-primary" : "text-muted"}`}
              >
                <span aria-hidden className="text-xl">
                  {t.emoji}
                </span>
                {t.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

/** Desktop has no bottom bar, so show the same tabs as a slim row under the header. */
export function DesktopNav() {
  const pathname = usePathname();
  const { ageMode } = useAgeMode();
  const tabs = TABS.filter((t) => (ageMode === "kid" ? !t.hideForKids : !t.kidsOnly));
  return (
    <nav className="hidden border-b border-line bg-background sm:block" aria-label="Main">
      <ul className="mx-auto flex max-w-3xl gap-1 px-4">
        {tabs.map((t) => {
          const active = t.href === "/" ? pathname === "/" : pathname.startsWith(t.href);
          return (
            <li key={t.href}>
              <Link
                href={t.href}
                aria-current={active ? "page" : undefined}
                className={`inline-flex min-h-11 items-center gap-1.5 border-b-2 px-3 text-sm font-bold ${active ? "border-primary text-primary" : "border-transparent text-muted hover:text-ink"}`}
              >
                <span aria-hidden>{t.emoji}</span>
                {t.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
