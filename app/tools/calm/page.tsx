"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Button, Card, Page, PageHeader, ReadAloud, Steps } from "@/components/ui";
import { pickByAge, useAgeMode } from "@/lib/age-mode";
import { FEELING_GROUPS, NEED_GROUPS } from "@/lib/nvc-data";
import { useProgress } from "@/lib/progress";

/** A ~60-second self-empathy flow. Nothing you pick here is saved. */

const MAX_FEELINGS = 3;
const MAX_NEEDS = 2;
const BEATS = 6; // 3 breaths: each breath is one "in" beat and one "out" beat
const BEAT_MS = 4000;

const UNMET_GROUPS = FEELING_GROUPS.filter((g) => g.kind === "unmet");
const ALL_FEELINGS = FEELING_GROUPS.flatMap((g) => g.feelings);
const ALL_NEEDS = NEED_GROUPS.flatMap((g) => g.needs);

function pick<T extends { id: string }>(all: T[], ids: string[]): T[] {
  return ids.map((id) => all.find((x) => x.id === id)).filter((x): x is T => Boolean(x));
}

function joinWords(words: string[]) {
  if (words.length <= 1) return words.join("");
  return `${words.slice(0, -1).join(", ")} and ${words[words.length - 1]}`;
}

function toggle(ids: string[], id: string, max: number, set: (next: string[]) => void) {
  if (ids.includes(id)) set(ids.filter((x) => x !== id));
  else if (ids.length < max) set([...ids, id]);
}

export default function CalmPage() {
  const { ageMode } = useAgeMode();
  const { markComplete } = useProgress();
  const kid = ageMode === "kid";

  const [step, setStep] = useState(0);
  const [feelingIds, setFeelingIds] = useState<string[]>([]);
  const [needIds, setNeedIds] = useState<string[]>([]);

  const feelingWords = pick(ALL_FEELINGS, feelingIds).map((f) => pickByAge(ageMode, { kid: f.kidWord, adult: f.word }));
  const needWords = pick(ALL_NEEDS, needIds).map((n) => pickByAge(ageMode, { kid: n.kidWord, adult: n.word }));

  const summary = kid
    ? `I feel ${joinWords(feelingWords)}, and ${joinWords(needWords)} matters to me. That makes sense.`
    : `I'm feeling ${joinWords(feelingWords)} because I need ${joinWords(needWords)}. That makes sense.`;

  const goToSummary = () => {
    markComplete("tools/calm");
    setStep(3);
  };

  const startOver = () => {
    setFeelingIds([]);
    setNeedIds([]);
    setStep(0);
  };

  return (
    <Page>
      <PageHeader
        emoji="😮‍💨"
        title="I'm upset right now"
        back="/tools"
        subtitle={pickByAge(ageMode, {
          kid: "Let's take a minute together.",
          adult: "About 60 seconds. Go one step at a time.",
        })}
      />
      <Steps current={step} total={4} />

      {step === 0 && <Breathe kid={kid} onNext={() => setStep(1)} />}

      {step === 1 && (
        <section>
          <h2 className="text-xl font-extrabold">{kid ? "What are you feeling?" : "Name what's going on"}</h2>
          <p className="mt-1 text-muted">
            {kid ? "Tap up to 3 that fit." : "Tap 1 to 3 feelings that fit right now. A guess is fine."}
          </p>
          <div className="mt-4 space-y-4">
            {UNMET_GROUPS.map((g) => (
              <div key={g.id}>
                <p className="mb-2 text-sm font-bold text-muted">{pickByAge(ageMode, { kid: g.kidLabel, adult: g.label })}</p>
                <div className="flex flex-wrap gap-2">
                  {g.feelings.map((f) => {
                    const selected = feelingIds.includes(f.id);
                    return (
                      <Chip
                        key={f.id}
                        emoji={f.emoji}
                        label={pickByAge(ageMode, { kid: f.kidWord, adult: f.word })}
                        selected={selected}
                        disabled={!selected && feelingIds.length >= MAX_FEELINGS}
                        color={g.color}
                        onClick={() => toggle(feelingIds, f.id, MAX_FEELINGS, setFeelingIds)}
                      />
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
          <p className="mt-4 text-sm text-muted" aria-live="polite">
            {feelingIds.length} of {MAX_FEELINGS} picked
          </p>
          <StepNav onBack={() => setStep(0)} onNext={() => setStep(2)} nextDisabled={feelingIds.length === 0} />
        </section>
      )}

      {step === 2 && (
        <section>
          <h2 className="text-xl font-extrabold">{kid ? "What do you need?" : "What matters to you right now?"}</h2>
          <p className="mt-1 text-muted">
            {kid ? "Tap up to 2." : "Tap 1 or 2 needs underneath that feeling."}
          </p>
          <div className="mt-4 space-y-4">
            {NEED_GROUPS.map((g) => (
              <div key={g.id}>
                <p className="mb-2 text-sm font-bold text-muted">
                  <span aria-hidden>{g.emoji} </span>
                  {pickByAge(ageMode, { kid: g.kidLabel, adult: g.label })}
                </p>
                <div className="flex flex-wrap gap-2">
                  {g.needs.map((n) => {
                    const selected = needIds.includes(n.id);
                    return (
                      <Chip
                        key={n.id}
                        label={pickByAge(ageMode, { kid: n.kidWord, adult: n.word })}
                        selected={selected}
                        disabled={!selected && needIds.length >= MAX_NEEDS}
                        onClick={() => toggle(needIds, n.id, MAX_NEEDS, setNeedIds)}
                      />
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
          <p className="mt-4 text-sm text-muted" aria-live="polite">
            {needIds.length} of {MAX_NEEDS} picked
          </p>
          <StepNav onBack={() => setStep(1)} onNext={goToSummary} nextDisabled={needIds.length === 0} />
        </section>
      )}

      {step === 3 && (
        <section className="space-y-5">
          <h2 className="text-xl font-extrabold">{kid ? "You're doing okay" : "Be kind to yourself"}</h2>
          <Card>
            <div className="flex items-start gap-3">
              <p className="flex-1 text-lg leading-relaxed">{summary}</p>
              <ReadAloud text={summary} label="Read this aloud" />
            </div>
          </Card>

          <div>
            <h3 className="mb-2 font-extrabold">{kid ? "Ideas for what to do next" : "Two ideas for what to do next"}</h3>
            <ul className="space-y-2">
              <li className="rounded-2xl border border-line bg-surface p-4">
                <span aria-hidden>🧘 </span>
                {pickByAge(ageMode, { kid: "Ask for a short break", adult: "Ask for a 10-minute break" })}
              </li>
              <li className="rounded-2xl border border-line bg-surface p-4">
                <span aria-hidden>💬 </span>
                {pickByAge(ageMode, { kid: "Tell a grown-up how you feel", adult: "Tell someone how you feel" })}
              </li>
            </ul>
          </div>

          <Link
            href="/tools/say-it"
            className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2 font-bold text-primary-ink hover:opacity-90"
          >
            🗣️ Help me say it →
          </Link>

          <div className="flex justify-center">
            <Button variant="ghost" onClick={startOver}>
              Start over
            </Button>
          </div>
        </section>
      )}
    </Page>
  );
}

/** Breathing circle: 3 slow breaths, skippable. Motion is turned off for reduced-motion users; the text still guides them. */
function Breathe({ kid, onNext }: { kid: boolean; onNext: () => void }) {
  const [beat, setBeat] = useState(-1); // -1 = get ready

  useEffect(() => {
    if (beat >= BEATS) return;
    const t = window.setTimeout(() => setBeat((b) => b + 1), beat < 0 ? 800 : BEAT_MS);
    return () => window.clearTimeout(t);
  }, [beat]);

  const done = beat >= BEATS;
  const inhale = beat >= 0 && beat % 2 === 0;
  const breath = Math.min(3, Math.floor(Math.max(beat, 0) / 2) + 1);

  const text = done
    ? kid
      ? "You did it! 🌟"
      : "Nice. You took three slow breaths."
    : beat < 0
      ? "Get ready…"
      : inhale
        ? kid
          ? "Smell the flower 🌸"
          : "Breathe in slowly"
        : kid
          ? "Blow out the candle 🕯️"
          : "Breathe out slowly";

  return (
    <Card className="text-center">
      <h2 className="text-xl font-extrabold">{kid ? "Let's breathe together" : "Breathe with the circle"}</h2>
      <div className="flex h-64 items-center justify-center">
        <div
          aria-hidden
          className="flex h-56 w-56 items-center justify-center rounded-full bg-primary-soft transition-transform ease-in-out motion-reduce:transition-none"
          style={{ transform: inhale ? "scale(1)" : "scale(0.5)", transitionDuration: `${BEAT_MS}ms` }}
        />
      </div>
      <div className="flex items-center justify-center gap-2">
        <p role="status" aria-live="polite" className="text-xl font-extrabold">
          {text}
        </p>
        {kid && <ReadAloud text={text} />}
      </div>
      <p className="mt-1 text-sm text-muted">{done ? "" : `Breath ${breath} of 3`}</p>
      <div className="mt-5 flex justify-center">
        {done ? (
          <Button onClick={onNext}>Next →</Button>
        ) : (
          <Button variant="secondary" onClick={onNext}>
            Skip
          </Button>
        )}
      </div>
    </Card>
  );
}

function StepNav({ onBack, onNext, nextDisabled }: { onBack: () => void; onNext: () => void; nextDisabled: boolean }) {
  return (
    <div className="mt-6 flex items-center justify-between gap-3">
      <Button variant="ghost" onClick={onBack}>
        ← Back
      </Button>
      <Button onClick={onNext} disabled={nextDisabled}>
        Continue →
      </Button>
    </div>
  );
}

function Chip({
  label,
  emoji,
  selected,
  disabled,
  color,
  onClick,
}: {
  label: string;
  emoji?: string;
  selected: boolean;
  disabled: boolean;
  color?: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      disabled={disabled}
      onClick={onClick}
      style={color ? { borderColor: color } : undefined}
      className={`inline-flex min-h-11 items-center gap-2 rounded-full border-2 px-4 py-2 font-semibold text-ink transition disabled:cursor-not-allowed disabled:opacity-40 ${
        selected ? "bg-primary-soft" : "bg-surface hover:bg-surface-2"
      } ${color ? "" : "border-line"}`}
    >
      {emoji && <span aria-hidden>{emoji}</span>}
      <span>{label}</span>
      {selected && (
        <span aria-hidden className="font-extrabold">
          ✓
        </span>
      )}
    </button>
  );
}
