"use client";

import { useState } from "react";
import { Button, Card, Page, PageHeader, ReadAloud, Steps } from "@/components/ui";
import { CoachingPanel, SafetyPanel } from "@/components/coaching";
import { pickByAge, useAgeMode } from "@/lib/age-mode";
import type { ApiResult, FeedbackResult, SafetyNotice } from "@/lib/ai/schemas";
import { FEELING_GROUPS, NEED_GROUPS } from "@/lib/nvc-data";

/** "Help me say it": a four-step builder, Observation, Feeling, Need, Request. Nothing is saved. */

type Key = "O" | "F" | "N" | "R";
const ORDER: Key[] = ["O", "F", "N", "R"];
const EMPTY: Record<Key, string> = { O: "", F: "", N: "", R: "" };

type StepDef = {
  key: Key;
  title: string;
  kidTitle: string;
  prompt: string; // how the sentence reads around the input
  tip: string;
  kidTip: string;
  example: string;
  chips?: "feelings" | "needs";
};

const STEPS: StepDef[] = [
  {
    key: "O",
    title: "Observation",
    kidTitle: "What happened",
    prompt: "When I see or hear…",
    tip: "Describe only what a camera could record. No blame, and no guessing about why.",
    kidTip: "Just say what happened, like a camera would.",
    example: "the dishes still in the sink at 8pm",
  },
  {
    key: "F",
    title: "Feeling",
    kidTitle: "What you feel",
    prompt: "I feel…",
    tip: "Name a feeling inside you. Words like “ignored” or “disrespected” are thoughts about them, so pick a feeling instead.",
    kidTip: "What do you feel inside?",
    example: "worried",
    chips: "feelings",
  },
  {
    key: "N",
    title: "Need",
    kidTitle: "What you need",
    prompt: "because I need…",
    tip: "What matters to you underneath the feeling? Needs are things everyone needs, like rest, help or fairness.",
    kidTip: "What do you need or care about?",
    example: "help and rest",
    chips: "needs",
  },
  {
    key: "R",
    title: "Request",
    kidTitle: "What you'd like",
    prompt: "Would you be willing to…",
    tip: "Ask for one clear, doable thing they could say yes or no to. Skip words like “always” or “never”.",
    kidTip: "What would you like them to do?",
    example: "rinse your plate and load it in the dishwasher",
  },
];

const FALLBACK_SAFETY: SafetyNotice = {
  message: "Let's pause here. Please talk to a grown-up or someone you trust right now.",
  resources: [],
};

type CoachState =
  | { kind: "idle" }
  | { kind: "loading" }
  | { kind: "error"; message: string }
  | { kind: "safety"; safety: SafetyNotice }
  | { kind: "done"; mode: "ai" | "demo"; coaching: FeedbackResult["coaching"] };

export default function SayItPage() {
  const { ageMode } = useAgeMode();
  const kid = ageMode === "kid";

  const [stepIndex, setStepIndex] = useState(0);
  const [vals, setVals] = useState<Record<Key, string>>(EMPTY);
  const [version, setVersion] = useState<"classic" | "casual">("classic");
  const [copyMsg, setCopyMsg] = useState("");
  const [coach, setCoach] = useState<CoachState>({ kind: "idle" });

  const step = STEPS[stepIndex];
  const isLast = stepIndex === STEPS.length - 1;
  const current = vals[step.key];
  const allFilled = ORDER.every((k) => vals[k].trim().length > 0);

  const or = (s: string) => s.trim() || "…";
  const classic = `When I see or hear ${or(vals.O)}, I feel ${or(vals.F)}, because I need ${or(vals.N)}. Would you be willing to ${or(vals.R)}?`;
  const casual = `Hey, when ${or(vals.O)}, I get ${or(vals.F)} — ${or(vals.N)} really matters to me. Could we ${or(vals.R)}?`;
  const shown = version === "classic" ? classic : casual;

  const setField = (k: Key, value: string) => {
    setVals((prev) => ({ ...prev, [k]: value }));
    setCoach({ kind: "idle" });
    setCopyMsg("");
  };

  const startOver = () => {
    setVals(EMPTY);
    setVersion("classic");
    setCoach({ kind: "idle" });
    setCopyMsg("");
    setStepIndex(0);
  };

  async function copyText() {
    try {
      await navigator.clipboard.writeText(shown);
      setCopyMsg("Copied! Paste it wherever you need it.");
    } catch {
      setCopyMsg("Copying isn't available here. Select the sentence above and copy it by hand.");
    }
  }

  async function checkWithCoach() {
    setCoach({ kind: "loading" });
    try {
      const res = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: "Message I want to say", attempt: classic, ageMode }),
      });
      const json = (await res.json()) as ApiResult<FeedbackResult>;
      if (json.ok) setCoach({ kind: "done", mode: json.mode, coaching: json.data.coaching });
      else if (json.error === "safety") setCoach({ kind: "safety", safety: json.safety ?? FALLBACK_SAFETY });
      else setCoach({ kind: "error", message: json.error });
    } catch {
      setCoach({ kind: "error", message: "Check your connection and try again." });
    }
  }

  return (
    <Page>
      <PageHeader
        emoji="🗣️"
        title="Help me say it"
        back="/tools"
        subtitle={pickByAge(ageMode, {
          kid: "Four small steps to find the words.",
          adult: "Four steps: observe, feel, need, request.",
        })}
      />
      <Steps current={stepIndex} total={STEPS.length} />

      <section aria-labelledby="say-step-title">
        <h2 id="say-step-title" className="text-xl font-extrabold">
          <span className="mr-2 inline-flex h-7 w-7 items-center justify-center rounded-full bg-primary-soft text-sm">
            {step.key}
          </span>
          {pickByAge(ageMode, { kid: step.kidTitle, adult: step.title })}
        </h2>

        <div className="mt-2 flex items-start gap-3">
          <p className="flex-1 text-muted">{pickByAge(ageMode, { kid: step.kidTip, adult: step.tip })}</p>
          {kid && <ReadAloud text={pickByAge(ageMode, { kid: step.kidTip, adult: step.tip })} label="Read the tip aloud" />}
        </div>
        <p className="mt-2 text-sm text-muted">
          Example: <em>{step.example}</em>{" "}
          <button
            type="button"
            onClick={() => setField(step.key, step.example)}
            className="ml-1 min-h-11 rounded-lg px-2 font-bold text-primary hover:bg-primary-soft"
          >
            Use this example
          </button>
        </p>

        <div className="mt-4">
          <label htmlFor="say-input" className="block font-bold">
            {step.prompt}
          </label>
          <input
            id="say-input"
            type="text"
            value={current}
            onChange={(e) => setField(step.key, e.target.value)}
            autoComplete="off"
            className="mt-2 min-h-11 w-full rounded-xl border border-line bg-surface px-3 py-2 text-ink focus:border-primary focus:outline-none"
          />
        </div>

        {step.chips && (
          <div className="mt-4">
            <p className="mb-2 text-sm font-bold text-muted">
              {step.chips === "feelings" ? "Or tap a feeling" : "Or tap a need"}
            </p>
            <div className="space-y-3">
              {step.chips === "feelings" &&
                FEELING_GROUPS.map((g) => (
                  <div key={g.id} className="flex flex-wrap gap-2">
                    {g.feelings.map((f) => {
                      const label = pickByAge(ageMode, { kid: f.kidWord, adult: f.word });
                      return (
                        <Chip
                          key={f.id}
                          label={label}
                          emoji={f.emoji}
                          selected={current.trim() === label}
                          color={g.color}
                          onClick={() => setField(step.key, label)}
                        />
                      );
                    })}
                  </div>
                ))}
              {step.chips === "needs" &&
                NEED_GROUPS.map((g) => (
                  <div key={g.id}>
                    <p className="mb-1 text-xs font-bold text-muted">
                      <span aria-hidden>{g.emoji} </span>
                      {pickByAge(ageMode, { kid: g.kidLabel, adult: g.label })}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {g.needs.map((n) => {
                        const label = pickByAge(ageMode, { kid: n.kidWord, adult: n.word });
                        return (
                          <Chip
                            key={n.id}
                            label={label}
                            selected={current.trim() === label}
                            onClick={() => setField(step.key, label)}
                          />
                        );
                      })}
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}
      </section>

      {!isLast && (
        <Card className="mt-6">
          <p className="text-sm font-bold text-muted">Your sentence so far</p>
          <p className="mt-2 text-lg leading-relaxed" aria-live="polite">
            {classic}
          </p>
        </Card>
      )}

      {isLast && (
        <section className="mt-6 space-y-4" aria-labelledby="say-final-title">
          <h2 id="say-final-title" className="text-xl font-extrabold">
            Two ways to say it
          </h2>
          <Card>
            <div role="group" aria-label="Choose a version" className="flex gap-2">
              <Toggle pressed={version === "classic"} onClick={() => setVersion("classic")}>
                Classic
              </Toggle>
              <Toggle pressed={version === "casual"} onClick={() => setVersion("casual")}>
                Casual
              </Toggle>
            </div>
            <p className="mt-4 text-lg leading-relaxed" aria-live="polite">
              {shown}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Button variant="secondary" onClick={copyText} disabled={!allFilled}>
                📋 Copy
              </Button>
              <Button variant="accent" onClick={checkWithCoach} disabled={!allFilled || coach.kind === "loading"}>
                {coach.kind === "loading" ? "Checking…" : "🧑‍🏫 Check with coach"}
              </Button>
            </div>
            <p role="status" aria-live="polite" className="mt-2 text-sm text-muted">
              {copyMsg}
            </p>
            {!allFilled && <p className="mt-2 text-sm text-muted">Fill in every step to copy or check the sentence.</p>}
          </Card>

          {coach.kind === "loading" && (
            <p role="status" className="text-muted">
              Checking your sentence…
            </p>
          )}
          {coach.kind === "error" && (
            <div role="alert" className="rounded-xl border-l-4 border-warn bg-warn-soft p-4">
              <p className="font-bold">The coach couldn&apos;t check this right now.</p>
              <p className="mt-1 text-sm">{coach.message}</p>
            </div>
          )}
          {coach.kind === "safety" && <SafetyPanel safety={coach.safety} />}
          {coach.kind === "done" && (
            <>
              <p className="text-sm text-muted">Coach checked the Classic version.</p>
              <CoachingPanel coaching={coach.coaching} mode={coach.mode} />
            </>
          )}
        </section>
      )}

      <div className="mt-6 flex items-center justify-between gap-3">
        {stepIndex > 0 ? (
          <Button variant="ghost" onClick={() => setStepIndex(stepIndex - 1)}>
            ← Back
          </Button>
        ) : (
          <span />
        )}
        {isLast ? (
          <Button variant="secondary" onClick={startOver}>
            Start over
          </Button>
        ) : (
          <Button onClick={() => setStepIndex(stepIndex + 1)} disabled={current.trim() === ""}>
            Next →
          </Button>
        )}
      </div>
    </Page>
  );
}

function Chip({
  label,
  emoji,
  selected,
  color,
  onClick,
}: {
  label: string;
  emoji?: string;
  selected: boolean;
  color?: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      style={color ? { borderColor: color } : undefined}
      className={`inline-flex min-h-11 items-center gap-2 rounded-full border-2 px-4 py-2 font-semibold text-ink transition ${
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

function Toggle({ pressed, onClick, children }: { pressed: boolean; onClick: () => void; children: string }) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className={`min-h-11 flex-1 rounded-xl border-2 px-4 py-2 font-bold transition ${
        pressed ? "border-primary bg-primary-soft text-ink" : "border-line bg-surface text-muted hover:bg-surface-2"
      }`}
    >
      {children}
    </button>
  );
}
