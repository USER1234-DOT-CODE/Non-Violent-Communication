"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { PageHeader, Page, ReadAloud } from "@/components/ui";
import { useAgeMode, pickByAge, type AgeMode } from "@/lib/age-mode";
import { FEELING_GROUPS, type Feeling, type FeelingGroup } from "@/lib/nvc-data";

type Kind = FeelingGroup["kind"];

const TABS: { kind: Kind; adult: string; kid: string }[] = [
  { kind: "met", adult: "When needs are met", kid: "When things are good" },
  { kind: "unmet", adult: "When needs aren’t met", kid: "When things are hard" },
];

export default function FeelingsPage() {
  const { ageMode } = useAgeMode();
  const [kind, setKind] = useState<Kind>("met");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  // Open the feeling named in the link, e.g. /reference/feelings#lonely.
  // Reads the URL hash (external state) once on mount, so setState here is intentional.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    const group = FEELING_GROUPS.find((g) => g.feelings.some((f) => f.id === id));
    if (!group) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time sync from the URL hash on mount
    setKind(group.kind);
    setSelectedId(id);
    requestAnimationFrame(() => document.getElementById(`feeling-${id}`)?.scrollIntoView({ block: "center" }));
  }, []);

  const selected = FEELING_GROUPS.flatMap((g) => g.feelings.map((f) => ({ feeling: f, group: g }))).find(
    (x) => x.feeling.id === selectedId,
  );
  const groups = FEELING_GROUPS.filter((g) => g.kind === kind);

  const chooseTab = (k: Kind) => {
    setKind(k);
    setSelectedId(null);
  };

  return (
    <Page>
      <PageHeader
        emoji="💛"
        title={pickByAge(ageMode, { kid: "Feelings", adult: "Feelings" })}
        subtitle={pickByAge(ageMode, {
          kid: "Tap a feeling to learn more.",
          adult: "Tap a feeling to see its name, a simpler word, and where it comes from.",
        })}
        back="/reference"
      />

      <div role="tablist" className="mb-6 grid grid-cols-2 gap-2 rounded-2xl bg-surface-2 p-1">
        {TABS.map((t) => {
          const active = kind === t.kind;
          return (
            <button
              key={t.kind}
              id={`tab-${t.kind}`}
              role="tab"
              type="button"
              aria-selected={active}
              aria-controls="feelings-panel"
              onClick={() => chooseTab(t.kind)}
              className={`min-h-11 rounded-xl px-3 py-2 font-bold transition ${
                active ? "bg-surface text-ink shadow-sm" : "text-muted hover:text-ink"
              }`}
            >
              {pickByAge(ageMode, { kid: t.kid, adult: t.adult })}
            </button>
          );
        })}
      </div>

      <div id="feelings-panel" role="tabpanel" aria-labelledby={`tab-${kind}`} className="space-y-5">
        {groups.map((g) => (
          <section
            key={g.id}
            aria-labelledby={`group-${g.id}`}
            className="rounded-2xl border border-line border-l-8 bg-surface p-4"
            style={{ borderLeftColor: g.color }}
          >
            <h2 id={`group-${g.id}`} className="mb-3 text-lg font-extrabold">
              {pickByAge(ageMode, { kid: g.kidLabel, adult: g.label })}
            </h2>
            <div className="flex flex-wrap gap-2">
              {g.feelings.map((f) => {
                const on = selectedId === f.id;
                return (
                  <button
                    key={f.id}
                    id={`feeling-${f.id}`}
                    type="button"
                    aria-pressed={on}
                    onClick={() => setSelectedId(on ? null : f.id)}
                    className={`inline-flex min-h-11 items-center gap-2 rounded-full border-2 px-4 py-2 font-bold transition ${
                      on ? "bg-surface-2 text-ink" : "bg-surface text-ink hover:bg-surface-2"
                    }`}
                    style={{ borderColor: g.color }}
                  >
                    <span aria-hidden>{f.emoji}</span>
                    {pickByAge(ageMode, { kid: f.kidWord, adult: f.word })}
                  </button>
                );
              })}
            </div>
            {selected && selected.group.id === g.id && (
              <div aria-live="polite">
                <FeelingDetail feeling={selected.feeling} group={g} ageMode={ageMode} />
              </div>
            )}
          </section>
        ))}
      </div>
    </Page>
  );
}

function FeelingDetail({ feeling, group, ageMode }: { feeling: Feeling; group: FeelingGroup; ageMode: AgeMode }) {
  const main = pickByAge(ageMode, { kid: feeling.kidWord, adult: feeling.word });
  const other = pickByAge(ageMode, { kid: feeling.word, adult: feeling.kidWord });
  const sentence = `I feel ${main} because I need…`;

  return (
    <div className="mt-4 rounded-xl bg-surface-2 p-4">
      <div className="flex items-start gap-3">
        <span aria-hidden className="text-5xl leading-none">
          {feeling.emoji}
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-2xl font-extrabold">{main}</p>
          {other !== main && (
            <p className="text-sm text-muted">
              {pickByAge(ageMode, { kid: "Grown-up word:", adult: "Simpler word:" })} {other}
            </p>
          )}
          <p className="text-sm text-muted">
            {pickByAge(ageMode, { kid: "Group:", adult: "Group:" })}{" "}
            {pickByAge(ageMode, { kid: group.kidLabel, adult: group.label })}
          </p>
        </div>
        <ReadAloud text={sentence} label="Read the example aloud" />
      </div>
      <p className="mt-4 rounded-lg bg-surface p-3 text-lg">{sentence}</p>
      <Link href="/reference/needs" className="mt-3 inline-flex min-h-11 items-center font-bold text-primary underline">
        {pickByAge(ageMode, { kid: "Which needs? See the needs →", adult: "Which needs? See the needs →" })}
      </Link>
    </div>
  );
}
