"use client";

import Link from "next/link";
import { useState } from "react";
import { LinkCard, Page, PageHeader, SectionTitle } from "@/components/ui";
import { useAgeMode, pickByAge } from "@/lib/age-mode";
import { ALL_FEELINGS, ALL_NEEDS } from "@/lib/nvc-data";

export default function ReferenceHub() {
  const { ageMode } = useAgeMode();
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();

  const feelingHits = q
    ? ALL_FEELINGS.filter((f) => f.word.toLowerCase().includes(q) || f.kidWord.toLowerCase().includes(q))
    : [];
  const needHits = q
    ? ALL_NEEDS.filter((n) => n.word.toLowerCase().includes(q) || n.kidWord.toLowerCase().includes(q))
    : [];
  const noHits = q !== "" && feelingHits.length === 0 && needHits.length === 0;

  return (
    <Page>
      <PageHeader
        emoji="📚"
        title="Reference library"
        subtitle={pickByAge(ageMode, {
          kid: "Look up a feeling or a need.",
          adult: "Look up feelings, needs and the four parts, fast.",
        })}
      />

      <label htmlFor="reference-search" className="mb-2 block text-sm font-bold text-muted">
        {pickByAge(ageMode, { kid: "Find a word", adult: "Search feelings and needs" })}
      </label>
      <input
        id="reference-search"
        type="search"
        inputMode="search"
        autoComplete="off"
        autoCapitalize="none"
        enterKeyHint="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={pickByAge(ageMode, { kid: "type a word, like happy", adult: "e.g. lonely, belonging, rest" })}
        className="min-h-12 w-full rounded-2xl border border-line bg-surface px-4 text-lg shadow-sm focus:border-primary focus:outline-none"
      />

      <div aria-live="polite" role="status" className="mt-4">
        {q && (
          <div className="space-y-4">
            {feelingHits.length > 0 && (
              <div>
                <p className="mb-2 text-sm font-bold text-muted">{pickByAge(ageMode, { kid: "Feelings", adult: "Feelings" })}</p>
                <div className="flex flex-wrap gap-2">
                  {feelingHits.map((f) => (
                    <Link
                      key={f.id}
                      href={`/reference/feelings#${f.id}`}
                      className="inline-flex min-h-11 items-center gap-2 rounded-full border-2 bg-surface px-4 font-bold hover:bg-surface-2"
                      style={{ borderColor: f.group.color }}
                    >
                      <span aria-hidden>{f.emoji}</span>
                      {pickByAge(ageMode, { kid: f.kidWord, adult: f.word })}
                    </Link>
                  ))}
                </div>
              </div>
            )}
            {needHits.length > 0 && (
              <div>
                <p className="mb-2 text-sm font-bold text-muted">{pickByAge(ageMode, { kid: "Things we need", adult: "Needs" })}</p>
                <div className="flex flex-wrap gap-2">
                  {needHits.map((n) => (
                    <Link
                      key={n.id}
                      href={`/reference/needs#${n.id}`}
                      className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-surface px-4 font-bold hover:bg-surface-2"
                    >
                      <span aria-hidden>{n.group.emoji}</span>
                      {pickByAge(ageMode, { kid: n.kidWord, adult: n.word })}
                    </Link>
                  ))}
                </div>
              </div>
            )}
            {noHits && (
              <p className="text-muted">
                {pickByAge(ageMode, {
                  kid: `We don’t have “${query.trim()}” yet. Try a different word.`,
                  adult: `Nothing matches “${query.trim()}”. Try a simpler word, or browse below.`,
                })}
              </p>
            )}
          </div>
        )}
      </div>

      <SectionTitle>{pickByAge(ageMode, { kid: "Go to", adult: "Browse" })}</SectionTitle>
      <div className="grid gap-3 sm:grid-cols-2">
        <LinkCard
          href="/reference/feelings"
          emoji="💛"
          title="Feelings"
          description={pickByAge(ageMode, { kid: "Ways you can feel", adult: "Feelings, grouped by when needs are met or not" })}
        />
        <LinkCard
          href="/reference/needs"
          emoji="🌱"
          title="Needs"
          description={pickByAge(ageMode, { kid: "What matters to you", adult: "The needs behind feelings, with examples" })}
        />
        <LinkCard
          href="/reference/decoder"
          emoji="🔍"
          title="Faux-feelings decoder"
          description={pickByAge(ageMode, { kid: "Find the feeling under a hard word", adult: "What is a feeling, and what is a judgment?" })}
        />
        <LinkCard
          href="/reference/four-parts"
          emoji="🧩"
          title="The four parts"
          description={pickByAge(ageMode, { kid: "A way to say how you feel", adult: "Observation, feeling, need, request" })}
        />
      </div>
    </Page>
  );
}
