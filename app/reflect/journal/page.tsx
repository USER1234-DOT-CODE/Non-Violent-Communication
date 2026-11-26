"use client";

import { useCallback, useId, useMemo, useState, type ReactNode } from "react";
import { Celebration } from "@/components/celebrate";
import { Button, Card, Page, PageHeader, ReadAloud, SectionTitle } from "@/components/ui";
import { FEELING_GROUPS, NEED_GROUPS, feelingById, needById } from "@/lib/nvc-data";
import { pickByAge, useAgeMode, type AgeMode } from "@/lib/age-mode";
import { markComplete, useLocalState, useProgress } from "@/lib/progress";
import { JOURNAL_INTRO, JOURNAL_PROMPTS, KID_WRITE_OPTIONS } from "../data";

type Entry = {
  id: string;
  date: string; // ISO timestamp
  happened: string;
  feelingIds: string[];
  feelingText: string;
  needIds: string[];
  needText: string;
  ask: string;
};

const ACTIVITY_ID = "reflect/journal";

/** The big emoji faces kids can tap. Each one is a normal feeling id, so it stays in sync with the chips. */
const KID_FACE_IDS = ["happy", "calm", "excited", "sad", "lonely", "worried", "frustrated", "angry"];

export default function JournalPage() {
  const { ageMode } = useAgeMode();
  const { isDone } = useProgress();
  const [entries, saveEntries] = useLocalState("journal", [] as Entry[]);
  // Rotating prompt: each saved page (or "Another prompt") moves to the next one. No counters.
  const [promptIdx, savePromptIdx] = useLocalState("journal-prompt", 0);
  const promptPos = Math.abs(promptIdx) % JOURNAL_PROMPTS.length;
  const promptText = pickByAge(ageMode, JOURNAL_PROMPTS[promptPos].text);

  const [happened, setHappened] = useState("");
  const [feelingIds, setFeelingIds] = useState<string[]>([]);
  const [feelingText, setFeelingText] = useState("");
  const [needIds, setNeedIds] = useState<string[]>([]);
  const [needText, setNeedText] = useState("");
  const [ask, setAsk] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [celebrate, setCelebrate] = useState(false);
  const closeCelebrate = useCallback(() => setCelebrate(false), []);

  const big = ageMode === "kid";
  const buttonTap = big ? "min-h-12!" : undefined;

  const sorted = useMemo(() => [...entries].sort((a, b) => b.date.localeCompare(a.date)), [entries]);

  const toggle = (list: string[], id: string, set: (v: string[]) => void) =>
    set(list.includes(id) ? list.filter((x) => x !== id) : [...list, id]);

  const feelingLabel = (id: string) => {
    const f = feelingById(id);
    return f ? pickByAge(ageMode, { kid: f.kidWord, adult: f.word }) : id;
  };
  const needLabel = (id: string) => {
    const n = needById(id);
    return n ? pickByAge(ageMode, { kid: n.kidWord, adult: n.word }) : id;
  };

  function save() {
    if (!happened.trim()) {
      setError(pickByAge(ageMode, { kid: "Please write what happened first.", adult: "Please describe what happened first." }));
      return;
    }
    setError(null);
    const entry: Entry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      date: new Date().toISOString(),
      happened: happened.trim(),
      feelingIds,
      feelingText: feelingText.trim(),
      needIds,
      needText: needText.trim(),
      ask: ask.trim(),
    };
    saveEntries([entry, ...entries]);
    if (!isDone(ACTIVITY_ID)) markComplete(ACTIVITY_ID);
    savePromptIdx(promptPos + 1);
    setHappened("");
    setFeelingIds([]);
    setFeelingText("");
    setNeedIds([]);
    setNeedText("");
    setAsk("");
    setCelebrate(true);
  }

  function remove(id: string) {
    const msg = pickByAge(ageMode, {
      kid: "Delete this journal page? It will be gone for good.",
      adult: "Delete this entry? This can't be undone.",
    });
    if (!window.confirm(msg)) return;
    saveEntries(entries.filter((e) => e.id !== id));
  }

  const promptLabels = {
    happened: pickByAge(ageMode, {
      kid: "What happened? Just what a camera would see.",
      adult: "What happened? (just the facts)",
    }),
    feeling: pickByAge(ageMode, {
      kid: "How did you feel? Tap any that fit, or write your own.",
      adult: "What did you feel? (optional)",
    }),
    need: pickByAge(ageMode, {
      kid: "What did you need? Tap any that fit, or write your own.",
      adult: "What did you need? (optional)",
    }),
    ask: pickByAge(ageMode, {
      kid: "Is there anything you'd like to ask for, from yourself or someone else?",
      adult: "Is there anything you'd like to ask for, of yourself or someone else?",
    }),
  };

  return (
    <Page>
      <PageHeader
        emoji="📓"
        back="/reflect"
        title={pickByAge(ageMode, { kid: "My journal", adult: "Journal" })}
        subtitle={pickByAge(ageMode, {
          kid: "Write about one thing. There are no wrong answers.",
          adult: "Four short prompts. Take your time.",
        })}
      />

      <Card>
        <section aria-label={pickByAge(ageMode, { kid: "Today's question", adult: "Prompt" })} className="mb-5 rounded-xl bg-accent-soft p-4">
          <div className="flex items-start justify-between gap-2">
            <p className="text-xs font-bold uppercase tracking-wide text-muted">
              {pickByAge(ageMode, { kid: "Today's question", adult: "Prompt" })}
            </p>
            {big && <ReadAloud text={`${promptText}. ${pickByAge(ageMode, JOURNAL_INTRO)}`} label="Read this prompt aloud" />}
          </div>
          <p className="mt-1 text-lg font-bold">{promptText}</p>
          <p className="mt-2 text-sm text-muted">{pickByAge(ageMode, JOURNAL_INTRO)}</p>
          <Button variant="secondary" className={`mt-3 ${buttonTap ?? ""}`} onClick={() => savePromptIdx(promptPos + 1)}>
            🔄 {pickByAge(ageMode, { kid: "Try a different question", adult: "Another prompt" })}
          </Button>
        </section>

        <p className="mb-4 rounded-xl bg-surface-2 px-3 py-2 text-sm text-muted">
          🔒 {pickByAge(ageMode, { kid: "Saved only on this device.", adult: "Saved only on this device." })}
        </p>

        <div className="space-y-6">
          <Field
            id="happened"
            label={promptLabels.happened}
            hint={big ? KID_WRITE_OPTIONS : undefined}
            ageMode={ageMode}
            readText={`${promptLabels.happened}. ${KID_WRITE_OPTIONS}`}
          >
            <textarea
              id="happened"
              value={happened}
              onChange={(e) => setHappened(e.target.value)}
              rows={3}
              className={inputClass}
              aria-required="true"
            />
          </Field>

          <Field id="feeling-text" label={promptLabels.feeling} ageMode={ageMode} readText={promptLabels.feeling}>
            {big ? (
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4" role="group" aria-label={promptLabels.feeling}>
                {KID_FACE_IDS.map((id) => {
                  const f = feelingById(id);
                  if (!f) return null;
                  const on = feelingIds.includes(id);
                  return (
                    <button
                      key={id}
                      type="button"
                      aria-pressed={on}
                      onClick={() => toggle(feelingIds, id, setFeelingIds)}
                      className={`flex min-h-12 flex-col items-center justify-center gap-1 rounded-2xl border-2 p-2 text-sm font-semibold transition ${
                        on ? "border-primary bg-primary-soft text-primary" : "border-line bg-surface text-ink hover:bg-surface-2"
                      }`}
                    >
                      <span aria-hidden className="text-3xl leading-none">
                        {on ? "✓" : f.emoji}
                      </span>
                      {pickByAge(ageMode, { kid: f.kidWord, adult: f.word })}
                    </button>
                  );
                })}
              </div>
            ) : (
              <ChipGroups
                big={false}
                groups={FEELING_GROUPS.map((g) => ({
                  id: g.id,
                  label: pickByAge(ageMode, { kid: g.kidLabel, adult: g.label }),
                  color: g.color,
                  items: g.feelings.map((f) => ({ id: f.id, label: pickByAge(ageMode, { kid: f.kidWord, adult: f.word }), emoji: f.emoji })),
                }))}
                selected={feelingIds}
                onToggle={(id) => toggle(feelingIds, id, setFeelingIds)}
              />
            )}
            <input
              id="feeling-text"
              type="text"
              value={feelingText}
              onChange={(e) => setFeelingText(e.target.value)}
              placeholder={pickByAge(ageMode, { kid: "Or write it here", adult: "Or name it in your own words" })}
              className={`${inputClass} mt-3`}
            />
          </Field>

          <Field id="need-text" label={promptLabels.need} ageMode={ageMode} readText={promptLabels.need}>
            <ChipGroups
              big={big}
              groups={NEED_GROUPS.map((g) => ({
                id: g.id,
                label: pickByAge(ageMode, { kid: g.kidLabel, adult: g.label }),
                color: undefined,
                items: g.needs.map((n) => ({ id: n.id, label: pickByAge(ageMode, { kid: n.kidWord, adult: n.word }), emoji: g.emoji })),
              }))}
              selected={needIds}
              onToggle={(id) => toggle(needIds, id, setNeedIds)}
            />
            <input
              id="need-text"
              type="text"
              value={needText}
              onChange={(e) => setNeedText(e.target.value)}
              placeholder={pickByAge(ageMode, { kid: "Or write it here", adult: "Or name it in your own words" })}
              className={`${inputClass} mt-3`}
            />
          </Field>

          <Field id="ask" label={promptLabels.ask} ageMode={ageMode} readText={promptLabels.ask}>
            <textarea id="ask" value={ask} onChange={(e) => setAsk(e.target.value)} rows={3} className={inputClass} />
          </Field>
        </div>

        {error && (
          <p role="alert" className="mt-4 text-sm font-semibold text-warn">
            {error}
          </p>
        )}

        <div className="mt-6">
          <Button onClick={save} className={buttonTap}>
            {pickByAge(ageMode, { kid: "Save my page", adult: "Save entry" })}
          </Button>
        </div>
      </Card>

      <SectionTitle>{pickByAge(ageMode, { kid: "Past pages", adult: "Past entries" })}</SectionTitle>
      {sorted.length === 0 ? (
        <p className="text-sm text-muted">
          {pickByAge(ageMode, { kid: "Your saved pages will show up here.", adult: "No entries yet." })}
        </p>
      ) : (
        <ul className="space-y-3">
          {sorted.map((e) => (
            <li key={e.id}>
              <Card>
                <div className="flex items-start justify-between gap-3">
                  <time dateTime={e.date} className="text-sm font-semibold text-muted">
                    {new Date(e.date).toLocaleString()}
                  </time>
                  <Button
                    variant="ghost"
                    className="min-h-11 px-3 text-sm text-warn"
                    onClick={() => remove(e.id)}
                    aria-label={pickByAge(ageMode, { kid: "Delete this page", adult: "Delete entry" })}
                  >
                    🗑 {pickByAge(ageMode, { kid: "Delete", adult: "Delete" })}
                  </Button>
                </div>
                <EntryLine label={promptLabels.happened}>{e.happened}</EntryLine>
                {(e.feelingIds.length > 0 || e.feelingText) && (
                  <EntryLine label={promptLabels.feeling}>
                    {[...e.feelingIds.map(feelingLabel), e.feelingText].filter(Boolean).join(", ")}
                  </EntryLine>
                )}
                {(e.needIds.length > 0 || e.needText) && (
                  <EntryLine label={promptLabels.need}>
                    {[...e.needIds.map(needLabel), e.needText].filter(Boolean).join(", ")}
                  </EntryLine>
                )}
                {e.ask && <EntryLine label={promptLabels.ask}>{e.ask}</EntryLine>}
              </Card>
            </li>
          ))}
        </ul>
      )}

      <Celebration
        show={celebrate}
        title={pickByAge(ageMode, { kid: "Page saved!", adult: "Entry saved" })}
        message={pickByAge(ageMode, {
          kid: "Thanks for writing it down. Hard days count here too.",
          adult: "Saved on this device. You can read it again any time.",
        })}
        onClose={closeCelebrate}
      />
    </Page>
  );
}

const inputClass =
  "w-full rounded-xl border border-line bg-surface px-3 py-2 text-ink placeholder:text-muted focus:border-primary focus:outline-none";

function Field({
  id,
  label,
  hint,
  children,
  ageMode,
  readText,
}: {
  id: string;
  label: string;
  hint?: string;
  children: ReactNode;
  ageMode: AgeMode;
  readText: string;
}) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between gap-2">
        <label htmlFor={id} className="font-bold">
          {label}
        </label>
        {ageMode === "kid" && <ReadAloud text={readText} label="Read this question aloud" />}
      </div>
      {hint && <p className="mb-2 text-sm text-muted">{hint}</p>}
      {children}
    </div>
  );
}

function EntryLine({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="mt-2">
      <p className="text-xs font-bold uppercase tracking-wide text-muted">{label}</p>
      <p className="whitespace-pre-wrap">{children}</p>
    </div>
  );
}

type ChipGroup = {
  id: string;
  label: string;
  color?: string;
  items: { id: string; label: string; emoji: string }[];
};

function ChipGroups({
  groups,
  selected,
  onToggle,
  big,
}: {
  groups: ChipGroup[];
  selected: string[];
  onToggle: (id: string) => void;
  big: boolean;
}) {
  const uid = useId();
  const size = big ? "min-h-12" : "min-h-11";
  return (
    <div className="space-y-3" role="group" aria-labelledby={`${uid}-hint`}>
      <p id={`${uid}-hint`} className="sr-only">
        Tap to select any that fit. Selected items show a check mark.
      </p>
      {groups.map((g) => (
        <div key={g.id}>
          <p className="mb-1 text-sm font-semibold text-muted">{g.label}</p>
          <div className="flex flex-wrap gap-2">
            {g.items.map((item) => {
              const on = selected.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => onToggle(item.id)}
                  style={g.color ? { borderColor: g.color } : undefined}
                  className={`inline-flex ${size} items-center gap-1.5 rounded-full border-2 px-3 py-1.5 text-sm font-semibold transition ${
                    on ? "bg-primary-soft text-primary" : "border-line bg-surface text-ink hover:bg-surface-2"
                  }`}
                >
                  <span aria-hidden>{on ? "✓" : item.emoji}</span>
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
