"use client";

import { useId, useState } from "react";
import { Button, Card, Page, PageHeader, Pill, ReadAloud } from "@/components/ui";
import { pickByAge, useAgeMode, type AgeMode } from "@/lib/age-mode";
import { markComplete, useLocalState, useProgress } from "@/lib/progress";
import { MISSIONS, type Mission } from "../data";

type Mood = "good" | "ok" | "hard";

type MissionReflection = {
  id: string;
  missionId: string;
  date: string; // ISO timestamp
  mood: Mood;
  note: string;
};

const MOODS: { id: Mood; emoji: string; label: { kid: string; adult: string } }[] = [
  { id: "good", emoji: "😊", label: { kid: "It went well", adult: "It went well" } },
  { id: "ok", emoji: "😐", label: { kid: "It was okay", adult: "It was okay" } },
  { id: "hard", emoji: "😕", label: { kid: "It was hard", adult: "It was hard" } },
];

export default function MissionsPage() {
  const { ageMode } = useAgeMode();

  return (
    <Page>
      <PageHeader
        emoji="🧭"
        back="/reflect"
        title={pickByAge(ageMode, { kid: "Real-life missions", adult: "Real-life missions" })}
        subtitle={pickByAge(ageMode, {
          kid: "Two small tries this week. Pick one and give it a go!",
          adult: "Two weekly practices. Try them in real conversations, then note how it went.",
        })}
      />
      <div className="space-y-5">
        {MISSIONS.map((m) => (
          <MissionCard key={m.id} mission={m} ageMode={ageMode} />
        ))}
      </div>
    </Page>
  );
}

function MissionCard({ mission, ageMode }: { mission: Mission; ageMode: AgeMode }) {
  const { isDone } = useProgress();
  const [reflections, saveReflections] = useLocalState("missionReflections", [] as MissionReflection[]);
  const [open, setOpen] = useState(false);
  const [mood, setMood] = useState<Mood | null>(null);
  const [note, setNote] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const uid = useId();

  const activityId = `reflect/missions/${mission.id}`;
  const mine = reflections
    .filter((r) => r.missionId === mission.id)
    .sort((a, b) => b.date.localeCompare(a.date));
  const instructions = pickByAge(ageMode, mission.instructions);
  const title = pickByAge(ageMode, mission.title);

  function save() {
    if (!mood) {
      setError(pickByAge(ageMode, { kid: "Pick a face first.", adult: "Choose how it went first." }));
      return;
    }
    setError(null);
    const entry: MissionReflection = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      missionId: mission.id,
      date: new Date().toISOString(),
      mood,
      note: note.trim(),
    };
    saveReflections([entry, ...reflections]);
    markComplete(activityId);
    setMood(null);
    setNote("");
    setOpen(false);
    setSaved(true);
  }

  return (
    <Card>
      <div className="flex items-start gap-3">
        <span aria-hidden className="text-3xl leading-none">
          {mission.emoji}
        </span>
        <div className="flex-1">
          <h2 className="flex flex-wrap items-center gap-2 text-lg font-extrabold">
            {title}
            {isDone(activityId) && <Pill tone="good">{pickByAge(ageMode, { kid: "Tried it!", adult: "Tried" })}</Pill>}
          </h2>
          <p className="mt-2 flex items-start gap-2">
            <span className="flex-1">{instructions}</span>
            {ageMode === "kid" && <ReadAloud text={`${title}. ${instructions}`} label="Read this mission aloud" />}
          </p>
          <p className="mt-3 rounded-xl bg-primary-soft px-3 py-2 text-sm">
            <span className="font-bold text-primary">{pickByAge(ageMode, { kid: "Why it helps: ", adult: "Why it helps: " })}</span>
            {mission.why}
          </p>
        </div>
      </div>

      {!open && (
        <div className="mt-4">
          <Button
            onClick={() => {
              setSaved(false);
              setOpen(true);
            }}
          >
            🙌 {pickByAge(ageMode, { kid: "I tried it!", adult: "I tried it!" })}
          </Button>
        </div>
      )}

      {open && (
        <form
          className="mt-4 space-y-4 rounded-xl border border-line bg-surface-2 p-4"
          onSubmit={(e) => {
            e.preventDefault();
            save();
          }}
        >
          <fieldset>
            <legend className="mb-2 font-bold">
              {pickByAge(ageMode, { kid: "How did it go?", adult: "How did it go?" })}
            </legend>
            <div className="flex flex-wrap gap-2">
              {MOODS.map((m) => {
                const on = mood === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    aria-pressed={on}
                    onClick={() => setMood(m.id)}
                    className={`inline-flex min-h-11 items-center gap-2 rounded-full border-2 px-4 py-1.5 font-semibold transition ${
                      on ? "border-primary bg-primary-soft text-primary" : "border-line bg-surface text-ink hover:bg-surface-2"
                    }`}
                  >
                    <span aria-hidden className="text-xl">
                      {m.emoji}
                    </span>
                    {pickByAge(ageMode, m.label)}
                    {on && <span aria-hidden>✓</span>}
                  </button>
                );
              })}
            </div>
          </fieldset>

          <div>
            <label htmlFor={`${uid}-note`} className="mb-2 block font-bold">
              {pickByAge(ageMode, { kid: "Anything you noticed? (optional)", adult: "Anything you noticed? (optional)" })}
            </label>
            <textarea
              id={`${uid}-note`}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              rows={2}
              className="w-full rounded-xl border border-line bg-surface px-3 py-2 text-ink focus:border-primary focus:outline-none"
            />
          </div>

          {error && (
            <p role="alert" className="text-sm font-semibold text-warn">
              {error}
            </p>
          )}

          <div className="flex flex-wrap gap-2">
            <Button type="submit">{pickByAge(ageMode, { kid: "Save", adult: "Save reflection" })}</Button>
            <Button variant="secondary" type="button" onClick={() => setOpen(false)}>
              {pickByAge(ageMode, { kid: "Not now", adult: "Cancel" })}
            </Button>
          </div>
        </form>
      )}

      {saved && !open && (
        <p role="status" className="mt-3 text-sm font-semibold text-good">
          {pickByAge(ageMode, { kid: "Great job trying! Saved on this device.", adult: "Reflection saved to this device." })}
        </p>
      )}

      {mine.length > 0 && (
        <div className="mt-4 border-t border-line pt-3">
          <p className="mb-2 text-sm font-bold text-muted">
            {pickByAge(ageMode, { kid: "Your tries", adult: "Your past tries" })}
          </p>
          <ul className="space-y-2 text-sm">
            {mine.slice(0, 5).map((r) => {
              const m = MOODS.find((x) => x.id === r.mood);
              return (
                <li key={r.id} className="flex flex-wrap items-baseline gap-x-2">
                  <span aria-hidden>{m?.emoji}</span>
                  <span className="text-muted">{new Date(r.date).toLocaleDateString()}</span>
                  {r.note && <span>{r.note}</span>}
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </Card>
  );
}
