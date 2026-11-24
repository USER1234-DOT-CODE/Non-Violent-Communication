"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { APP_NAME } from "@/lib/site";
import { useAgeMode, type AgeMode } from "@/lib/age-mode";

const TABS = [
  { href: "/", label: "Home", emoji: "🏠" },
  { href: "/learn", label: "Learn", emoji: "📘" },
  { href: "/practice", label: "Practice", emoji: "💬", hideForKids: true },
  { href: "/kids", label: "Kids", emoji: "🦉", kidsOnly: true },
  { href: "/reference", label: "Look up", emoji: "📚" },
  { href: "/tools", label: "Help now", emoji: "🧰" },
];

export function TopBar() {
  const { ageMode, setAgeMode } = useAgeMode();
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-background/90 backdrop-blur">
      <div className="mx-auto flex max-w-3xl items-center justify-between gap-3 px-4 py-3">
        <Link href="/" className="flex items-center gap-2 text-lg font-extrabold">
          <span aria-hidden>🌱</span> {APP_NAME}
        </Link>
        <label className="flex items-center gap-2 text-sm text-muted">
          <span className="hidden sm:inline">I am</span>
          <select
            value={ageMode}
            onChange={(e) => setAgeMode(e.target.value as AgeMode)}
            className="rounded-lg border border-line bg-surface px-2 py-1 font-semibold text-ink"
            aria-label="Age mode"
          >
            <option value="kid">a kid (5–12)</option>
            <option value="teen">a teen</option>
            <option value="adult">an adult</option>
          </select>
        </label>
      </div>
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
                className={`flex flex-col items-center px-3 py-2 text-xs font-bold ${active ? "text-primary" : "text-muted"}`}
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
