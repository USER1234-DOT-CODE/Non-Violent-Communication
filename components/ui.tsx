"use client";

import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { canSpeak, speak } from "@/lib/speech";

/**
 * Shared UI kit. Every section should build from these so the app looks like one product.
 * Styling uses the tokens in app/globals.css (bg-surface, text-ink, text-muted, bg-primary, border-line...).
 */

export function Page({ children }: { children: ReactNode }) {
  return <div className="mx-auto w-full max-w-3xl px-4 pb-28 pt-6 sm:pb-12">{children}</div>;
}

export function PageHeader({ title, subtitle, emoji, back = "/" }: { title: string; subtitle?: string; emoji?: string; back?: string | null }) {
  return (
    <header className="mb-6">
      {back !== null && (
        <Link href={back} className="mb-3 inline-block text-sm font-semibold text-muted hover:text-ink">
          ← Back
        </Link>
      )}
      <h1 className="flex items-center gap-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
        {emoji && <span aria-hidden>{emoji}</span>}
        {title}
      </h1>
      {subtitle && <p className="mt-1 text-muted">{subtitle}</p>}
    </header>
  );
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-2xl border border-line bg-surface p-5 shadow-sm ${className}`}>{children}</div>;
}

type BtnVariant = "primary" | "secondary" | "ghost" | "accent";
const btnStyles: Record<BtnVariant, string> = {
  primary: "bg-primary text-primary-ink hover:opacity-90",
  accent: "bg-accent text-white hover:opacity-90",
  secondary: "border border-line bg-surface text-ink hover:bg-surface-2",
  ghost: "text-primary hover:bg-primary-soft",
};

export function Button({
  variant = "primary",
  className = "",
  ...props
}: ComponentProps<"button"> & { variant?: BtnVariant }) {
  return (
    <button
      {...props}
      className={`nvc-btn inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 py-2 font-bold transition disabled:cursor-not-allowed disabled:opacity-50 ${btnStyles[variant]} ${className}`}
    />
  );
}

/** A tappable card that links somewhere. */
export function LinkCard({ href, title, description, emoji, badge }: { href: string; title: string; description?: string; emoji?: string; badge?: string }) {
  return (
    <Link
      href={href}
      className="group flex items-start gap-3 rounded-2xl border border-line bg-surface p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-primary hover:shadow"
    >
      {emoji && (
        <span aria-hidden className="text-3xl leading-none">
          {emoji}
        </span>
      )}
      <span className="flex-1">
        <span className="flex items-center gap-2 font-bold group-hover:text-primary">
          {title}
          {badge && <Pill tone="good">{badge}</Pill>}
        </span>
        {description && <span className="mt-0.5 block text-sm text-muted">{description}</span>}
      </span>
    </Link>
  );
}

type Tone = "neutral" | "primary" | "accent" | "good" | "warn";
const pillTones: Record<Tone, string> = {
  neutral: "bg-surface-2 text-muted",
  primary: "bg-primary-soft text-primary",
  accent: "bg-accent-soft text-accent",
  good: "bg-good-soft text-good",
  warn: "bg-warn-soft text-warn",
};
export function Pill({ children, tone = "neutral" }: { children: ReactNode; tone?: Tone }) {
  return <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-bold ${pillTones[tone]}`}>{children}</span>;
}

/** Feedback box after an answer. */
export function Feedback({ tone, title, children }: { tone: "good" | "warn" | "primary"; title: string; children?: ReactNode }) {
  const styles = { good: "border-good bg-good-soft", warn: "border-warn bg-warn-soft", primary: "border-primary bg-primary-soft" }[tone];
  return (
    <div role="status" className={`mt-4 rounded-xl border-l-4 p-4 ${styles}`}>
      <p className="font-bold">{title}</p>
      {children && <div className="mt-1 text-sm">{children}</div>}
    </div>
  );
}

/** Speaker button that reads text aloud. Always include on kid-facing screens. */
export function ReadAloud({ text, label = "Read aloud" }: { text: string; label?: string }) {
  return (
    <button
      type="button"
      onClick={() => canSpeak() && speak(text)}
      aria-label={label}
      title={label}
      className="nvc-readaloud inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent-soft text-lg hover:opacity-80"
    >
      🔊
    </button>
  );
}

/** Simple step progress bar: <Steps current={1} total={4} /> */
export function Steps({ current, total }: { current: number; total: number }) {
  return (
    <div className="mb-4 flex gap-1.5" aria-label={`Step ${current + 1} of ${total}`}>
      {Array.from({ length: total }).map((_, i) => (
        <div key={i} className={`h-2 flex-1 rounded-full ${i <= current ? "bg-primary" : "bg-line"}`} />
      ))}
    </div>
  );
}

export function SectionTitle({ children }: { children: ReactNode }) {
  return <h2 className="mb-3 mt-8 text-lg font-extrabold">{children}</h2>;
}
