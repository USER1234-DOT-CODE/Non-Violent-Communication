"use client";

import { useCallback, useEffect, useState } from "react";
import { Celebration } from "@/components/celebrate";
import { Button, Card, Page, PageHeader, ReadAloud, Steps } from "@/components/ui";
import { pickByAge, useAgeMode } from "@/lib/age-mode";
import { NEED_GROUPS } from "@/lib/nvc-data";
import { useLocalState, useProgress } from "@/lib/progress";
import { useSettings } from "@/lib/settings";
import { canSpeak, speak } from "@/lib/speech";
import { buildReflection, feelingNames, needName, QUADRANTS, type Checkin, type Quadrant, type QuadrantId } from "./data";

type Step = "grid" | "feeling" | "need" | "note" | "done";

const NOT_SURE = "not-sure";
const SAVE_LIMIT = 7;
const CHECKIN_ID = "checkin/daily";

function instructionFor(step: Step, q: Quadrant | null, kid: boolean): string {
  if (step === "grid") return kid ? "How are you feeling right now? Tap the box that's closest." : "How are you feeling right now? Pick the box that's closest.";
  if (step === "feeling") return kid ? "Which word fits? You can pick two." : "Which words fit best? Pick one or two.";
  if (step === "need" && q) {
    if (q.pleasant) return kid ? "What's making this feel good?" : "Which need is being met?";
    return kid ? "What might you need?" : "What might you be needing?";
  }
  if (step === "note") return "Want to add a note? It stays on this device.";
  return "";
}

function formatDate(iso: string): string {
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? "" : d.toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" });
}

/** Builds a stored check-in. Clock reads live here, outside the component, so renders stay pure. */
function makeEntry(quadrant: QuadrantId, feelings: string[], need: string | null, note: string): Checkin {
  const now = new Date();
  const trimmed = note.trim();
  return {
    id: now.getTime().toString(),
    at: now.toISOString(),
    quadrant,
    feelings,
    need,
    note: trimmed ? trimmed.slice(0, 280) : undefined,
  };
}

function chipClass(on: boolean, big: string) {
  return `${big} inline-flex items-center gap-2 rounded-full border-2 px-4 py-2 font-bold transition ${
    on ? "border-primary bg-primary-soft text-primary" : "border-line bg-surface text-ink hover:border-primary"
  }`;
}

export default function CheckinPage() {
  const { ageMode } = useAgeMode();
  const isKid = ageMode === "kid";
  const { settings } = useSettings();
  const { markComplete } = useProgress();
  const [history, saveHistory] = useLocalState<Checkin[]>("checkins", []);

  const [step, setStep] = useState<Step>("grid");
  const [quadrantId, setQuadrantId] = useState<QuadrantId | null>(null);
  const [picked, setPicked] = useState<string[]>([]);
  const [needChoice, setNeedChoice] = useState<string | null>(null); // a need id, NOT_SURE, or null
  const [note, setNote] = useState("");
  const [finished, setFinished] = useState<Checkin | null>(null);
  const [celebrate, setCelebrate] = useState(false);

  const quadrant = QUADRANTS.find((q) => q.id === quadrantId) ?? null;
  const total = isKid ? 3 : 4;
  const stepIndex = { grid: 0, feeling: 1, need: 2, note: 3, done: total }[step];
  const instruction = instructionFor(step, quadrant, isKid);
  const big = isKid ? "min-h-12 text-lg" : "";
  const feelingOptions = quadrant ? (isKid ? quadrant.kidFeelings : quadrant.feelings) : [];

  // Kids: read each instruction aloud when the setting is on.
  useEffect(() => {
    if (isKid && settings.autoRead && instruction && canSpeak()) speak(instruction);
  }, [instruction, isKid, settings.autoRead]);

  const closeCelebration = useCallback(() => setCelebrate(false), []);

  const pickQuadrant = (id: QuadrantId) => {
    setQuadrantId(id);
    setPicked([]);
    setNeedChoice(null);
    setStep("feeling");
  };

  // Up to two feeling words; picking a third drops the first.
  const toggleFeeling = (id: string) =>
    setPicked((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev.slice(-1), id]));

  const reset = () => {
    setStep("grid");
    setQuadrantId(null);
    setPicked([]);
    setNeedChoice(null);
    setNote("");
    setFinished(null);
  };

  const finish = () => {
    if (!quadrant || picked.length === 0 || !needChoice) return;
    const entry = makeEntry(quadrant.id, picked, needChoice === NOT_SURE ? null : needChoice, !isKid ? note : "");
    saveHistory([entry, ...history].slice(0, SAVE_LIMIT));
    markComplete(CHECKIN_ID);
    setFinished(entry);
    setStep("done");
    setCelebrate(true);
  };

  const reflection = finished ? buildReflection(finished, isKid) : null;

  return (
    <Page>
      <PageHeader
        title="Check in"
        emoji="💛"
        subtitle={pickByAge(ageMode, {
          kid: "A quick look at how you feel.",
          adult: "Under a minute: notice how you feel, and what you might be needing.",
        })}
      />

      {step !== "done" && (
        <>
          <Steps current={stepIndex} total={total} />
          <div className="mb-4 flex items-start gap-3">
            <h2 className="text-xl font-extrabold">{instruction}</h2>
            {isKid && <ReadAloud text={instruction} label="Read the question aloud" />}
          </div>
        </>
      )}

      {step === "grid" && (
        <>
          <p className="mb-3 text-muted">All feelings are welcome here.</p>
          <div className="mb-2 grid grid-cols-2 gap-3 text-center text-xs font-bold uppercase tracking-wide text-muted">
            <span>{isKid ? "Not so good" : "Unpleasant"}</span>
            <span>{isKid ? "Good" : "Pleasant"}</span>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {QUADRANTS.map((q) => (
              <QuadrantButton key={q.id} q={q} kid={isKid} onPick={pickQuadrant} />
            ))}
          </div>
          <p className="mt-3 text-sm text-muted">
            {isKid ? "Top row: lots of energy. Bottom row: not much energy." : "Top row: higher energy. Bottom row: lower energy."}
          </p>
        </>
      )}

      {step === "feeling" && quadrant && (
        <Card>
          <div role="group" aria-label="Feeling words" className="flex flex-wrap gap-2">
            {feelingOptions.map((f) => {
              const on = picked.includes(f.id);
              return (
                <button key={f.id} type="button" aria-pressed={on} onClick={() => toggleFeeling(f.id)} className={chipClass(on, big)}>
                  <span aria-hidden>{f.emoji}</span>
                  {isKid ? f.kidWord : f.word}
                  {on && <span aria-hidden>✓</span>}
                </button>
              );
            })}
          </div>
          <p className="mt-3 text-sm text-muted">{picked.length === 0 ? "Pick the closest word." : `Picked: ${feelingNames(picked, isKid)}`}</p>
          <div className="mt-5 flex items-center justify-between gap-2">
            <Button variant="ghost" className={big} onClick={() => setStep("grid")}>
              ← Back
            </Button>
            <Button className={big} disabled={picked.length === 0} onClick={() => setStep("need")}>
              Next
            </Button>
          </div>
        </Card>
      )}

      {step === "need" && quadrant && (
        <Card>
          <div className="space-y-5">
            {NEED_GROUPS.map((g) => (
              <fieldset key={g.id}>
                <legend className="mb-2 text-sm font-extrabold text-muted">
                  <span aria-hidden>{g.emoji}</span> {isKid ? g.kidLabel : g.label}
                </legend>
                <div className="flex flex-wrap gap-2">
                  {g.needs.map((n) => {
                    const on = needChoice === n.id;
                    return (
                      <button key={n.id} type="button" aria-pressed={on} onClick={() => setNeedChoice(n.id)} className={chipClass(on, big)}>
                        {isKid ? n.kidWord : n.word}
                        {on && <span aria-hidden>✓</span>}
                      </button>
                    );
                  })}
                </div>
              </fieldset>
            ))}
            <button
              type="button"
              aria-pressed={needChoice === NOT_SURE}
              onClick={() => setNeedChoice(NOT_SURE)}
              className={`${chipClass(needChoice === NOT_SURE, big)} w-full justify-center border-dashed`}
            >
              {isKid ? "Not sure, and that's fine" : "Not sure yet, and that's fine"}
              {needChoice === NOT_SURE && <span aria-hidden>✓</span>}
            </button>
          </div>
          <div className="mt-5 flex items-center justify-between gap-2">
            <Button variant="ghost" className={big} onClick={() => setStep("feeling")}>
              ← Back
            </Button>
            <Button className={big} disabled={!needChoice} onClick={() => (isKid ? finish() : setStep("note"))}>
              {isKid ? "Done" : "Next"}
            </Button>
          </div>
        </Card>
      )}

      {step === "note" && !isKid && (
        <Card>
          <label htmlFor="checkin-note" className="block font-bold">
            Optional note
          </label>
          <p className="text-sm text-muted">It stays on this device.</p>
          <textarea
            id="checkin-note"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            maxLength={280}
            rows={3}
            placeholder="What's going on, in a sentence or two?"
            className="mt-2 w-full rounded-xl border border-line bg-surface-2 p-3 text-ink"
          />
          <div className="mt-5 flex items-center justify-between gap-2">
            <Button variant="ghost" onClick={() => setStep("need")}>
              ← Back
            </Button>
            <Button onClick={finish}>Finish</Button>
          </div>
        </Card>
      )}

      {step === "done" && finished && reflection && (
        <Card>
          <p role="status" className={`font-bold ${isKid ? "text-xl" : "text-lg"}`}>
            {reflection.text}
          </p>
          <p className="mt-3 text-muted">{reflection.tip}</p>
          <Button variant="secondary" className={`mt-5 w-full ${big}`} onClick={reset}>
            Start a new check-in
          </Button>
        </Card>
      )}

      <section aria-labelledby="my-checkins" className="mt-10">
        <h2 id="my-checkins" className="mb-1 text-lg font-extrabold">
          My check-ins
        </h2>
        <p className="mb-3 text-sm text-muted">The last {SAVE_LIMIT} are saved on this device. All feelings are welcome here.</p>
        {history.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-line p-4 text-muted">Nothing yet. Your check-ins will show up here.</p>
        ) : (
          <ul className="divide-y divide-line rounded-2xl border border-line bg-surface">
            {history.slice(0, SAVE_LIMIT).map((c) => (
              <li key={c.id} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 p-4">
                <span className="text-sm text-muted">{formatDate(c.at)}</span>
                <span className="font-bold">{feelingNames(c.feelings, isKid)}</span>
                <span className="text-sm">
                  <span className="text-muted">Need: </span>
                  {needName(c.need, isKid)}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>

      {celebrate && (
        <Celebration
          show={celebrate}
          title={pickByAge(ageMode, { kid: "Thanks for checking in!", adult: "Checked in" })}
          message={pickByAge(ageMode, {
            kid: "You noticed how you feel. That takes practice!",
            adult: "Naming what's going on inside you is a real skill.",
          })}
          onClose={closeCelebration}
        />
      )}
    </Page>
  );
}

function QuadrantButton({ q, kid, onPick }: { q: Quadrant; kid: boolean; onPick: (id: QuadrantId) => void }) {
  const label = kid ? q.kidLabel : q.label;
  const energy = q.high ? (kid ? "Lots of energy" : "High energy") : kid ? "Not much energy" : "Low energy";
  const words = (kid ? q.kidFeelings : q.feelings)
    .slice(0, 3)
    .map((f) => (kid ? f.kidWord : f.word))
    .join(", ");
  return (
    <button
      type="button"
      onClick={() => onPick(q.id)}
      className="flex min-h-36 flex-col items-center justify-center gap-1 rounded-2xl border-2 border-line bg-surface p-3 text-center shadow-sm transition hover:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
    >
      <span aria-hidden className="text-4xl leading-none">
        {q.emoji}
      </span>
      <span className={`font-extrabold leading-tight ${kid ? "text-lg" : ""}`}>{label}</span>
      <span className="text-xs font-bold text-muted">{energy}</span>
      <span className="text-xs text-muted">{words}</span>
    </button>
  );
}
