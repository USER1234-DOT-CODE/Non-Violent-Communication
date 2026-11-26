"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Page, PageHeader, ReadAloud } from "@/components/ui";
import { useAgeMode, pickByAge, type AgeMode } from "@/lib/age-mode";
import { FEELING_GROUPS, NEED_GROUPS, feelingById, type Need, type NeedGroup } from "@/lib/nvc-data";
import { FEELING_NEEDS, NEED_NOTES } from "../data";
import { FavoriteStar } from "../favorite-star";
import { tapClass, useReferenceMemory } from "../memory";

export default function NeedsPage() {
  const { ageMode } = useAgeMode();
  const memory = useReferenceMemory();
  const tap = tapClass(ageMode);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  // Open the need named in the link, e.g. /reference/needs#rest.
  // Reads the URL hash (external state) once on mount, so setState here is intentional.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!NEED_GROUPS.some((g) => g.needs.some((n) => n.id === id))) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time sync from the URL hash on mount
    setSelectedId(id);
    requestAnimationFrame(() => document.getElementById(`need-${id}`)?.scrollIntoView({ block: "center" }));
  }, []);

  const choose = (id: string) => {
    const open = selectedId !== id;
    setSelectedId(open ? id : null);
    if (open) memory.noteRecent(`need:${id}`);
  };

  return (
    <Page>
      <PageHeader
        emoji="🌱"
        title={pickByAge(ageMode, { kid: "Needs", adult: "Needs" })}
        subtitle={pickByAge(ageMode, {
          kid: "Things that matter to everyone. Tap one.",
          adult: "Needs are universal. Tap one to see what it means.",
        })}
        back="/reference"
      />

      <div className="grid gap-4 sm:grid-cols-2">
        {NEED_GROUPS.map((g) => (
          <NeedGroupCard
            key={g.id}
            group={g}
            selectedId={selectedId}
            onSelect={choose}
            ageMode={ageMode}
            tap={tap}
            isFavorite={memory.isFavorite}
            onToggleFavorite={memory.toggleFavorite}
          />
        ))}
      </div>
    </Page>
  );
}

function NeedGroupCard({
  group,
  selectedId,
  onSelect,
  ageMode,
  tap,
  isFavorite,
  onToggleFavorite,
}: {
  group: NeedGroup;
  selectedId: string | null;
  onSelect: (id: string) => void;
  ageMode: AgeMode;
  tap: string;
  isFavorite: (key: string) => boolean;
  onToggleFavorite: (key: string) => void;
}) {
  const selected = group.needs.find((n) => n.id === selectedId);
  return (
    <section aria-labelledby={`need-group-${group.id}`} className="rounded-2xl border border-line bg-surface p-4 shadow-sm">
      <h2 id={`need-group-${group.id}`} className="mb-3 flex items-center gap-2 text-lg font-extrabold">
        <span aria-hidden className="text-2xl">
          {group.emoji}
        </span>
        {pickByAge(ageMode, { kid: group.kidLabel, adult: group.label })}
      </h2>
      <div className="flex flex-col gap-2">
        {group.needs.map((n) => {
          const on = selectedId === n.id;
          return (
            <button
              key={n.id}
              id={`need-${n.id}`}
              type="button"
              aria-expanded={on}
              onClick={() => onSelect(n.id)}
              className={`flex ${tap} items-center justify-between rounded-xl border px-4 py-2 text-left font-bold transition ${
                on ? "border-primary bg-primary-soft text-primary" : "border-line bg-surface hover:bg-surface-2"
              }`}
            >
              {pickByAge(ageMode, { kid: n.kidWord, adult: n.word })}
              <span aria-hidden className="text-muted">
                {on ? "▲" : "▼"}
              </span>
            </button>
          );
        })}
      </div>
      {selected && (
        <NeedDetail
          need={selected}
          ageMode={ageMode}
          tap={tap}
          isFavorite={isFavorite(`need:${selected.id}`)}
          onToggleFavorite={() => onToggleFavorite(`need:${selected.id}`)}
        />
      )}
    </section>
  );
}

function NeedDetail({
  need,
  ageMode,
  tap,
  isFavorite,
  onToggleFavorite,
}: {
  need: Need;
  ageMode: AgeMode;
  tap: string;
  isFavorite: boolean;
  onToggleFavorite: () => void;
}) {
  const note = NEED_NOTES[need.id];
  if (!note) return null;
  const main = pickByAge(ageMode, { kid: need.kidWord, adult: need.word });
  const explain = pickByAge(ageMode, note.explain);
  const strategy = pickByAge(ageMode, note.strategy);
  const relatedFeelings = Object.entries(FEELING_NEEDS)
    .filter(([, needIds]) => needIds.includes(need.id))
    .map(([id]) => feelingById(id))
    .filter((f): f is NonNullable<typeof f> => Boolean(f));

  return (
    <div aria-live="polite" className="mt-3 space-y-3 rounded-xl bg-surface-2 p-4">
      <div className="flex items-start justify-between gap-2">
        <p className="text-xl font-extrabold">{main}</p>
        <div className="flex items-center gap-2">
          <FavoriteStar on={isFavorite} onToggle={onToggleFavorite} name={main} tap={tap} />
          <ReadAloud text={`${main}. ${explain}`} />
        </div>
      </div>
      <p>{explain}</p>
      <div className="rounded-lg bg-surface p-3">
        <p className="mb-2 text-sm font-bold text-muted">
          {pickByAge(ageMode, { kid: "Need vs. one way to get it", adult: "Need vs. strategy" })}
        </p>
        <p>
          <span className="font-bold">{pickByAge(ageMode, { kid: "What matters:", adult: "Need:" })}</span> {main}
        </p>
        <p className="mt-1">
          <span className="font-bold">{pickByAge(ageMode, { kid: "One way:", adult: "Strategy:" })}</span> {strategy}
        </p>
        <p className="mt-2 text-sm text-muted">
          {pickByAge(ageMode, {
            kid: "The need stays the same. There are lots of ways to get it.",
            adult: "The need stays the same. A strategy is one way to meet it, and you can try others.",
          })}
        </p>
      </div>
      {relatedFeelings.length > 0 && (
        <div>
          <p className="mb-2 text-sm font-bold text-muted">
            {pickByAge(ageMode, { kid: "Feelings that can come from it", adult: "Feelings this need can show up as" })}
          </p>
          <div className="flex flex-wrap gap-2">
            {relatedFeelings.map((f) => (
              <Link
                key={f.id}
                href={`/reference/feelings#${f.id}`}
                className={`inline-flex ${tap} items-center gap-2 rounded-full border-2 bg-surface px-4 font-bold hover:bg-surface-2`}
                style={{ borderColor: FEELING_GROUPS.find((g) => g.feelings.some((x) => x.id === f.id))?.color }}
              >
                <span aria-hidden>{f.emoji}</span>
                {pickByAge(ageMode, { kid: f.kidWord, adult: f.word })}
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
