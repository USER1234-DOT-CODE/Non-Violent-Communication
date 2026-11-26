"use client";

import Link from "next/link";
import { Page, ReadAloud } from "@/components/ui";
import { useAgeMode, pickByAge } from "@/lib/age-mode";
import { COMPONENTS, NEED_GROUPS, feelingById } from "@/lib/nvc-data";
import { FOUR_PARTS, POCKET_MET, POCKET_REQUESTS, POCKET_UNMET } from "../data";

/**
 * A one-page cheat sheet. Print it with the button, or keep it offline once printed.
 * Anything with print:hidden is left off the paper. The card itself is kept compact to fit one page.
 */
export default function PocketCardPage() {
  const { ageMode } = useAgeMode();
  const kid = ageMode === "kid";
  const T = (k: string, a: string) => pickByAge(ageMode, { kid: k, adult: a });

  const metFeelings = POCKET_MET.map(feelingById).filter((f): f is NonNullable<typeof f> => Boolean(f));
  const unmetFeelings = POCKET_UNMET.map(feelingById).filter((f): f is NonNullable<typeof f> => Boolean(f));
  const needs = NEED_GROUPS.flatMap((g) => g.needs.map((n) => ({ ...n, emoji: g.emoji })));

  return (
    <Page>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 print:hidden">
        <Link href="/reference" className="inline-flex min-h-11 items-center text-sm font-semibold text-muted hover:text-ink">
          ← Back
        </Link>
        <button
          type="button"
          onClick={() => window.print()}
          className={`inline-flex ${kid ? "min-h-12" : "min-h-11"} items-center gap-2 rounded-xl bg-primary px-5 font-bold text-primary-ink hover:opacity-90`}
        >
          <span aria-hidden>🖨️</span>
          {T("Print my card", "Print")}
        </button>
      </div>
      <p className="mb-4 text-muted print:hidden">
        {T(
          "Print this page and keep it in your bag. It works without internet.",
          "Print this one-page card to keep handy. Once printed, it works offline.",
        )}
      </p>

      <article className="rounded-2xl border border-line bg-surface p-4 text-sm shadow-sm print:rounded-none print:border-0 print:bg-white print:p-0 print:text-[9.5pt] print:text-black print:shadow-none sm:p-5 sm:text-base">
        <header className="mb-3 flex items-baseline justify-between gap-2 border-b border-line pb-2 print:border-black">
          <h1 className="text-xl font-extrabold print:text-[14pt]">{T("My words card", "NVC pocket card")}</h1>
          <p className="text-xs text-muted print:text-[8pt] print:text-black">
            {T("Feelings · Needs · Parts · Asking", "Heartwise reference")}
          </p>
        </header>

        {/* Four parts: one example each */}
        <section aria-labelledby="pc-parts" className="mb-3">
          <h2 id="pc-parts" className="mb-1.5 font-extrabold">
            {T("The four parts", "The four parts")}
          </h2>
          <ol className="grid gap-1.5 sm:grid-cols-2">
            {COMPONENTS.map((c) => {
              const ex = FOUR_PARTS[c.id].examples[0];
              const pair = pickByAge(ageMode, { kid: ex.kid, adult: ex.adult });
              return (
                <li key={c.id} className="rounded-lg border border-line p-2 print:break-inside-avoid print:border-black print:rounded-none">
                  <p className="font-bold">
                    <span aria-hidden className="mr-1">{kid ? c.emoji : ""}</span>
                    {pickByAge(ageMode, { kid: c.kidLabel, adult: c.label })}
                  </p>
                  <p className="italic">“{pair.tryThis}”</p>
                  <p className="text-xs text-muted print:text-[8pt] print:text-black">
                    {T("Instead of", "Instead of")}: “{pair.insteadOf}”
                  </p>
                </li>
              );
            })}
          </ol>
        </section>

        {/* Feelings: met vs unmet */}
        <section aria-labelledby="pc-feelings" className="mb-3">
          <h2 id="pc-feelings" className="mb-1.5 font-extrabold">
            {T("Feelings", "Feelings")}
          </h2>
          <div className="grid gap-2 sm:grid-cols-2">
            <FeelingList
              title={T("When needs are met", "When needs are met")}
              items={metFeelings.map((f) => ({ id: f.id, emoji: f.emoji, label: pickByAge(ageMode, { kid: f.kidWord, adult: f.word }) }))}
              kid={kid}
            />
            <FeelingList
              title={T("When needs aren’t met", "When needs aren’t met")}
              items={unmetFeelings.map((f) => ({ id: f.id, emoji: f.emoji, label: pickByAge(ageMode, { kid: f.kidWord, adult: f.word }) }))}
              kid={kid}
            />
          </div>
        </section>

        {/* Needs */}
        <section aria-labelledby="pc-needs" className="mb-3">
          <h2 id="pc-needs" className="mb-1.5 font-extrabold">
            {T("Needs", "Needs")}
          </h2>
          <ul className="grid grid-cols-2 gap-x-3 gap-y-1 sm:grid-cols-3 print:grid-cols-4">
            {needs.map((n) => (
              <li key={n.id} className="flex items-center gap-1">
                {kid && <span aria-hidden>{n.emoji}</span>}
                {pickByAge(ageMode, { kid: n.kidWord, adult: n.word })}
              </li>
            ))}
          </ul>
        </section>

        {/* Request starters */}
        <section aria-labelledby="pc-requests">
          <h2 id="pc-requests" className="mb-1.5 font-extrabold">
            {T("Three ways to ask", "Three ways to ask")}
          </h2>
          <ul className="space-y-1">
            {POCKET_REQUESTS.map((r, i) => (
              <li key={i} className="flex items-start gap-2">
                <span aria-hidden>{kid ? "🙏" : "→"}</span>
                <span>{pickByAge(ageMode, r)}</span>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-xs text-muted print:text-[8pt] print:text-black">
            {T("It’s okay if they say no. Ask again later.", "Make it easy to say no. A request is not a demand.")}
          </p>
        </section>
      </article>

      <div className="mt-4 flex items-start justify-between gap-2 print:hidden">
        <p className="text-sm text-muted">
          {T("Read the card aloud", "Hear the card read aloud")}
        </p>
        <ReadAloud
          label={T("Read the card aloud", "Read the card aloud")}
          text={T(
            "My words card. Four parts: what I saw, how I feel, what matters to me, and what I would like.",
            "NVC pocket card. Four parts: observation, feeling, need, and request.",
          )}
        />
      </div>
    </Page>
  );
}

function FeelingList({
  title,
  items,
  kid,
}: {
  title: string;
  items: { id: string; emoji: string; label: string }[];
  kid: boolean;
}) {
  return (
    <div className="rounded-lg border border-line p-2 print:rounded-none print:border-black print:break-inside-avoid">
      <p className="mb-1 text-xs font-bold uppercase tracking-wide text-muted print:text-black">{title}</p>
      <ul className="grid grid-cols-2 gap-x-3 gap-y-0.5">
        {items.map((f) => (
          <li key={f.id} className="flex items-center gap-1">
            {kid && <span aria-hidden>{f.emoji}</span>}
            {f.label}
          </li>
        ))}
      </ul>
    </div>
  );
}
