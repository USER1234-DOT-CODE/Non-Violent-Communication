"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { LinkCard, Page, PageHeader, Pill, ReadAloud, SectionTitle } from "@/components/ui";
import { useAgeMode, pickByAge, type AgeMode } from "@/lib/age-mode";
import { useSettings } from "@/lib/settings";
import { canSpeak, speak } from "@/lib/speech";
import { FavoriteStar } from "./favorite-star";
import { tapClass, useReferenceMemory, type ReferenceMemory } from "./memory";
import { entryByKey, KIND_LABEL, searchEntries, type Entry } from "./search";

const KID_SUBTITLE = "Look up a feeling or a need.";

export default function ReferenceHub() {
  const { ageMode } = useAgeMode();
  const { settings } = useSettings();
  const memory = useReferenceMemory();
  const tap = tapClass(ageMode);
  const [query, setQuery] = useState("");

  const searching = query.trim() !== "";
  const hits = searchEntries(query);
  const favorites = memory.favorites.map(entryByKey).filter((e): e is Entry => Boolean(e));
  const recent = memory.recent.map(entryByKey).filter((e): e is Entry => Boolean(e));

  // Kid mode with auto-read on: read the main instruction aloud once when the screen opens.
  useEffect(() => {
    if (ageMode === "kid" && settings.autoRead && canSpeak()) speak(KID_SUBTITLE);
  }, [ageMode, settings.autoRead]);

  return (
    <Page>
      <PageHeader
        emoji="📚"
        title="Reference library"
        subtitle={pickByAge(ageMode, {
          kid: KID_SUBTITLE,
          adult: "Look up feelings, needs and the four parts, fast.",
        })}
      />

      {favorites.length > 0 && (
        <MemoryRow
          title={pickByAge(ageMode, { kid: "My favorites", adult: "Your favorites" })}
          entries={favorites}
          ageMode={ageMode}
          tap={tap}
          memory={memory}
        />
      )}
      {recent.length > 0 && (
        <MemoryRow
          title={pickByAge(ageMode, { kid: "Looked at lately", adult: "Recently looked up" })}
          entries={recent}
          ageMode={ageMode}
          tap={tap}
          memory={memory}
        />
      )}

      <label htmlFor="reference-search" className="mb-2 mt-6 block text-sm font-bold text-muted">
        {pickByAge(ageMode, { kid: "Find a word", adult: "Search feelings, needs and the four parts" })}
      </label>
      <input
        id="reference-search"
        type="search"
        inputMode="search"
        autoComplete="off"
        autoCapitalize="none"
        spellCheck={false}
        enterKeyHint="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={pickByAge(ageMode, { kid: "type a word, like happy", adult: "e.g. stressed, left out, ignored, rest" })}
        className="min-h-12 w-full rounded-2xl border border-line bg-surface px-4 text-lg shadow-sm focus:border-primary focus:outline-none"
      />

      <div aria-live="polite" role="status" className="mt-4">
        {searching && hits.length > 0 && (
          <ul className="space-y-3">
            {hits.map((hit, i) => (
              <ResultCard key={hit.entry.key} entry={hit.entry} best={i === 0} ageMode={ageMode} tap={tap} memory={memory} />
            ))}
          </ul>
        )}
        {searching && hits.length === 0 && (
          <p className="text-muted">
            {pickByAge(ageMode, {
              kid: `We don’t have “${query.trim()}” yet. Try a word like happy, sad or mad.`,
              adult: `Nothing matches “${query.trim()}”. Try a simpler word, like “stressed”, “left out” or “rest”.`,
            })}
          </p>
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
        <LinkCard
          href="/reference/pocket-card"
          emoji="🖨️"
          title="Pocket card"
          description={pickByAge(ageMode, { kid: "A one-page sheet to print", adult: "A printable one-page cheat sheet" })}
        />
      </div>
    </Page>
  );
}

function MemoryRow({
  title,
  entries,
  ageMode,
  tap,
  memory,
}: {
  title: string;
  entries: Entry[];
  ageMode: AgeMode;
  tap: string;
  memory: ReferenceMemory;
}) {
  return (
    <section className="mb-4" aria-label={title}>
      <h2 className="mb-2 text-sm font-bold text-muted">{title}</h2>
      <div className="flex flex-wrap gap-2">
        {entries.map((e) => (
          <EntryChip key={e.key} entry={e} ageMode={ageMode} tap={tap} onOpen={() => memory.noteRecent(e.key)} />
        ))}
      </div>
    </section>
  );
}

function EntryChip({ entry, ageMode, tap, onOpen }: { entry: Entry; ageMode: AgeMode; tap: string; onOpen: () => void }) {
  return (
    <Link
      href={entry.href}
      onClick={onOpen}
      className={`inline-flex ${tap} items-center gap-2 rounded-full border border-line bg-surface px-4 font-bold hover:bg-surface-2`}
    >
      <span aria-hidden>{entry.emoji}</span>
      {pickByAge(ageMode, { kid: entry.kidWord, adult: entry.word })}
    </Link>
  );
}

function ResultCard({
  entry,
  best,
  ageMode,
  tap,
  memory,
}: {
  entry: Entry;
  best: boolean;
  ageMode: AgeMode;
  tap: string;
  memory: ReferenceMemory;
}) {
  const [open, setOpen] = useState(false);
  const label = pickByAge(ageMode, { kid: entry.kidWord, adult: entry.word });
  const kind = pickByAge(ageMode, KIND_LABEL[entry.kind]);
  const explain = pickByAge(ageMode, entry.explain);
  const saveable = entry.kind === "feeling" || entry.kind === "need";
  const related = entry.related.map(entryByKey).filter((e): e is Entry => Boolean(e));
  const onOpen = () => memory.noteRecent(entry.key);

  return (
    <li className="rounded-2xl border border-line bg-surface p-4 shadow-sm">
      <div className="flex items-start gap-3">
        <span aria-hidden className="text-3xl leading-none">
          {entry.emoji}
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-lg font-extrabold">{label}</p>
          <div className="mt-1 flex flex-wrap items-center gap-2">
            <Pill tone={entry.kind === "thought" ? "warn" : "primary"}>{kind}</Pill>
            {best && <Pill tone="good">{pickByAge(ageMode, { kid: "Closest match", adult: "Best match" })}</Pill>}
          </div>
        </div>
        {saveable && (
          <FavoriteStar
            on={memory.isFavorite(entry.key)}
            onToggle={() => memory.toggleFavorite(entry.key)}
            name={label}
            tap={tap}
          />
        )}
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        <button
          type="button"
          aria-expanded={open}
          onClick={() => {
            if (!open) onOpen();
            setOpen(!open);
          }}
          className={`inline-flex ${tap} items-center rounded-xl border border-line bg-surface px-4 font-bold hover:bg-surface-2`}
        >
          {open
            ? pickByAge(ageMode, { kid: "Hide", adult: "Hide" })
            : pickByAge(ageMode, { kid: "What is this?", adult: "What is this?" })}
        </button>
        <Link
          href={entry.href}
          onClick={onOpen}
          className={`inline-flex ${tap} items-center rounded-xl bg-primary px-4 font-bold text-primary-ink hover:opacity-90`}
        >
          {pickByAge(ageMode, { kid: "Open page →", adult: "Open page →" })}
        </Link>
      </div>

      {open && (
        <div aria-live="polite" className="mt-3 space-y-3 rounded-xl bg-surface-2 p-3">
          <div className="flex items-start justify-between gap-2">
            <p>{explain}</p>
            <ReadAloud text={`${label}. ${explain}`} label="Read the explanation aloud" />
          </div>
          {related.length > 0 && (
            <div>
              <p className="mb-2 text-sm font-bold text-muted">
                {pickByAge(ageMode, { kid: "Connected to", adult: "Related needs and feelings" })}
              </p>
              <div className="flex flex-wrap gap-2">
                {related.map((r) => (
                  <EntryChip key={r.key} entry={r} ageMode={ageMode} tap={tap} onOpen={() => memory.noteRecent(r.key)} />
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </li>
  );
}
