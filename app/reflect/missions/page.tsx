"use client";

import { useCallback, useId, useState } from "react";
import { Celebration } from "@/components/celebrate";
import { Button, Card, Page, PageHeader, Pill, ReadAloud } from "@/components/ui";
import { pickByAge, useAgeMode, type AgeMode } from "@/lib/age-mode";
import { dateKey } from "@/lib/habits";
import { markComplete, useLocalState, useProgress } from "@/lib/progress";
import { MISSIONS, PLAN_MOMENTS, type Mission } from "../data";

/**
 * An "if-then" plan: "When [moment], I will [action]."
 * Research on implementation intentions suggests a specific moment makes follow-through more likely,
 * so every mission starts with a plan. startedOn is the local date the plan was made (dateKey()).
 */
type Plan = { when: string; action: string; startedOn: string };
type Plans = Record<string, Plan>;
type Outcome = "did" | "sort";
type Try = { missionId: string; date: string; outcome: Outcome; note: string };

const OUTCOMES: Record<Outcome, { emoji: string; label: string }> = {
  did: { emoji: "🙌", label: "I did it" },
  sort: { emoji: "🙂", label: "Sort of" },
};

const inputClass =
  "w-full rounded-xl border border-line bg-surface px-3 py-2 text-ink placeholder:text-muted focus:border-primary focus:outline-none";

const NOT_YET_LABEL = "Not yet, and that's okay";

export default function MissionsPage() {
  const { ageMode } = useAgeMode();
  const [plans, savePlans] = useLocalState("mission-plans", {} as Plans);
  const [tries, saveTries] = useLocalState("mission-tries", [] as Try[]);

  function setPlan(missionId: string, plan: Plan | null) {
    const next = { ...plans };
    if (plan) next[missionId] = plan;
    else delete next[missionId];
    savePlans(next);
  }

  function recordTry(missionId: string, outcome: Outcome, note: string) {
    const entry: Try = {
      missionId,
      date: new Date().toISOString(),
      outcome,
      note: note.trim(),
    };
    saveTries([entry, ...tries]);
  }

  return (
    <Page>
      <PageHeader
        emoji="🧭"
        back="/reflect"
        title={pickByAge(ageMode, { kid: "Real-life missions", adult: "Real-life missions" })}
        subtitle={pickByAge(ageMode, {
          kid: "Make a plan for one small try. Then check in on a later day.",
          adult: "Pick a moment and an action. Check in on a later day, and be honest about how it went.",
        })}
      />
      <div className="space-y-5">
        {MISSIONS.map((m) => (
          <MissionCard
            key={m.id}
            mission={m}
            ageMode={ageMode}
            plan={plans[m.id]}
            tries={tries.filter((t) => t.missionId === m.id).slice(0, 3)}
            onSavePlan={(plan) => setPlan(m.id, plan)}
            onRecordTry={(outcome, note) => recordTry(m.id, outcome, note)}
          />
        ))}
      </div>
    </Page>
  );
}

function MissionCard({
  mission,
  ageMode,
  plan,
  tries,
  onSavePlan,
  onRecordTry,
}: {
  mission: Mission;
  ageMode: AgeMode;
  plan: Plan | undefined;
  tries: Try[];
  onSavePlan: (plan: Plan | null) => void;
  onRecordTry: (outcome: Outcome, note: string) => void;
}) {
  const { isDone } = useProgress();
  const activityId = `reflect/missions/${mission.id}`;
  const today = dateKey();
  const uid = useId();

  // draft: the plan form is open with these starting values. null = form closed.
  const [draft, setDraft] = useState<{ when: string; action: string } | null>(null);
  const [notYet, setNotYet] = useState(false);
  const [note, setNote] = useState("");
  const [celebrate, setCelebrate] = useState<{ message?: string } | null>(null);
  const closeCelebrate = useCallback(() => setCelebrate(null), []);

  const title = pickByAge(ageMode, mission.title);
  const instructions = pickByAge(ageMode, mission.instructions);
  const big = ageMode === "kid";
  const buttonTap = big ? "min-h-12!" : undefined;
  const checkInReady = plan !== undefined && plan.startedOn !== today;
  const planSentence = plan ? `When ${plan.when}, I will ${plan.action}.` : "";

  function openForm(start: { when: string; action: string }) {
    setNotYet(false);
    setDraft(start);
  }

  function checkIn(outcome: Outcome) {
    markComplete(activityId);
    onRecordTry(outcome, note);
    onSavePlan(null);
    setNote("");
    setNotYet(false);
    setCelebrate({
      message:
        outcome === "sort"
          ? pickByAge(ageMode, {
              kid: "Sort of counts! Trying is the big part.",
              adult: "Partly is still practice. Real life is messy.",
            })
          : undefined,
    });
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
            {big && <ReadAloud text={`${title}. ${instructions}`} label="Read this mission aloud" />}
          </p>
          <p className="mt-3 rounded-xl bg-primary-soft px-3 py-2 text-sm">
            <span className="font-bold text-primary">Why it helps: </span>
            {mission.why}
          </p>
        </div>
      </div>

      {/* 1. Plan step: pick a moment and an action. */}
      {draft === null && !checkInReady && (
        <div className="mt-4 space-y-2">
          {plan ? (
            <>
              <p className="rounded-xl border border-line bg-surface-2 px-3 py-2 text-sm">
                <span className="font-bold">{pickByAge(ageMode, { kid: "My plan: ", adult: "Your plan: " })}</span>
                {planSentence}
              </p>
              <Button variant="secondary" className={buttonTap} onClick={() => openForm({ when: plan.when, action: plan.action })}>
                {pickByAge(ageMode, { kid: "Change my plan", adult: "Change plan" })}
              </Button>
            </>
          ) : (
            <Button className={buttonTap} onClick={() => openForm({ when: "", action: pickByAge(ageMode, mission.planAction) })}>
              🗓 {pickByAge(ageMode, { kid: "Make a plan", adult: "Make a plan" })}
            </Button>
          )}
        </div>
      )}

      {draft !== null && (
        <PlanForm
          ageMode={ageMode}
          initial={draft}
          canCancel={Boolean(plan)}
          uid={uid}
          onCancel={() => setDraft(null)}
          onSave={(next) => {
            onSavePlan({ ...next, startedOn: today });
            setDraft(null);
          }}
        />
      )}

      {/* 2. Check-in on a later day (never the same day the plan was made). */}
      {checkInReady && draft === null && plan && (
        <div className="mt-4 space-y-3 rounded-xl border border-line bg-surface-2 p-4">
          <p className="font-bold">{pickByAge(ageMode, { kid: "How did it go?", adult: "How did it go?" })}</p>
          <p className="text-sm text-muted">{planSentence}</p>
          <div className="flex flex-wrap gap-2" role="group" aria-label="How did it go?">
            <Button className={buttonTap} onClick={() => checkIn("did")}>
              🙌 I did it!
            </Button>
            <Button variant="secondary" className={buttonTap} onClick={() => checkIn("sort")}>
              🙂 Sort of
            </Button>
            <Button variant="ghost" className={buttonTap} aria-expanded={notYet} onClick={() => setNotYet((v) => !v)}>
              🌱 {NOT_YET_LABEL}
            </Button>
          </div>

          {notYet && (
            <div className="space-y-2 rounded-xl bg-surface p-3">
              <p className="text-sm">
                {pickByAge(ageMode, {
                  kid: "That's okay. Plans often need a small change. What would help?",
                  adult: "That's okay. Plans often need a small change. What would help?",
                })}
              </p>
              <div className="flex flex-wrap gap-2">
                <Button variant="secondary" className={buttonTap} onClick={() => { onSavePlan({ ...plan, startedOn: today }); setNotYet(false); }}>
                  Keep this plan for next time
                </Button>
                <Button variant="secondary" className={buttonTap} onClick={() => openForm({ when: "", action: plan.action })}>
                  Pick an easier moment
                </Button>
                <Button variant="ghost" className={buttonTap} onClick={() => onSavePlan(null)}>
                  Put this plan away
                </Button>
              </div>
            </div>
          )}

          <div>
            <label htmlFor={`${uid}-note`} className="mb-1 block text-sm font-bold">
              {pickByAge(ageMode, { kid: "Anything you noticed? (optional)", adult: "Anything you noticed? (optional)" })}
            </label>
            <input
              id={`${uid}-note`}
              type="text"
              value={note}
              maxLength={140}
              onChange={(e) => setNote(e.target.value)}
              className={inputClass}
            />
          </div>
        </div>
      )}

      {tries.length > 0 && (
        <div className="mt-4 border-t border-line pt-3">
          <p className="mb-2 text-sm font-bold text-muted">{pickByAge(ageMode, { kid: "Your tries", adult: "Your past tries" })}</p>
          <ul className="space-y-2 text-sm">
            {tries.map((t) => (
              <li key={t.date} className="flex flex-wrap items-baseline gap-x-2">
                <span aria-hidden>{OUTCOMES[t.outcome].emoji}</span>
                <span className="text-muted">{new Date(t.date).toLocaleDateString()}</span>
                <span>{OUTCOMES[t.outcome].label}</span>
                {t.note && <span>, {t.note}</span>}
              </li>
            ))}
          </ul>
        </div>
      )}

      <Celebration show={celebrate !== null} message={celebrate?.message} onClose={closeCelebrate} />
    </Card>
  );
}

function PlanForm({
  ageMode,
  initial,
  canCancel,
  uid,
  onSave,
  onCancel,
}: {
  ageMode: AgeMode;
  initial: { when: string; action: string };
  canCancel: boolean;
  uid: string;
  onSave: (next: { when: string; action: string }) => void;
  onCancel: () => void;
}) {
  const [when, setWhen] = useState(initial.when);
  const [action, setAction] = useState(initial.action);
  const [error, setError] = useState<string | null>(null);
  const moments = ageMode === "kid" ? PLAN_MOMENTS.kid : PLAN_MOMENTS.adult;
  const chipTap = ageMode === "kid" ? "min-h-12" : "min-h-11";
  const buttonTap = ageMode === "kid" ? "min-h-12!" : undefined;

  function submit() {
    if (!when.trim() || !action.trim()) {
      setError(
        pickByAge(ageMode, {
          kid: "Fill in both boxes: the moment, and what you will do.",
          adult: "Add both a moment and an action to make the plan.",
        }),
      );
      return;
    }
    setError(null);
    onSave({ when: when.trim(), action: action.trim() });
  }

  return (
    <form
      className="mt-4 space-y-4 rounded-xl border border-line bg-surface-2 p-4"
      onSubmit={(e) => {
        e.preventDefault();
        submit();
      }}
    >
      <p className="text-sm text-muted">
        {pickByAge(ageMode, {
          kid: "A plan with a time and a place is easier to remember.",
          adult: "A plan that names a specific moment is easier to follow through on than good intentions alone.",
        })}
      </p>

      <div>
        <div className="mb-2 flex items-center justify-between gap-2">
          <label htmlFor={`${uid}-when`} className="font-bold">
            When...
          </label>
          {ageMode === "kid" && <ReadAloud text="When. Pick a moment, or type your own." label="Read this aloud" />}
        </div>
        <div className="mb-2 flex flex-wrap gap-2" role="group" aria-label="Quick picks for a moment">
          {moments.map((m) => {
            const on = when === m;
            return (
              <button
                key={m}
                type="button"
                aria-pressed={on}
                onClick={() => setWhen(m)}
                className={`inline-flex ${chipTap} items-center gap-1.5 rounded-full border-2 px-3 py-1.5 text-sm font-semibold transition ${
                  on ? "border-primary bg-primary-soft text-primary" : "border-line bg-surface text-ink hover:bg-surface-2"
                }`}
              >
                {on && <span aria-hidden>✓</span>}
                {m}
              </button>
            );
          })}
        </div>
        <input
          id={`${uid}-when`}
          type="text"
          value={when}
          onChange={(e) => setWhen(e.target.value)}
          placeholder={pickByAge(ageMode, { kid: "Or type your own", adult: "Or type your own moment" })}
          className={inputClass}
        />
      </div>

      <div>
        <div className="mb-2 flex items-center justify-between gap-2">
          <label htmlFor={`${uid}-action`} className="font-bold">
            I will...
          </label>
          {ageMode === "kid" && <ReadAloud text="I will. Say what you will do." label="Read this aloud" />}
        </div>
        <input id={`${uid}-action`} type="text" value={action} onChange={(e) => setAction(e.target.value)} className={inputClass} />
      </div>

      <p className="rounded-xl bg-primary-soft px-3 py-2 text-sm">
        <span className="font-bold text-primary">{pickByAge(ageMode, { kid: "My plan: ", adult: "Your plan: " })}</span>
        When {when.trim() || "..."}, I will {action.trim() || "..."}.
      </p>

      {error && (
        <p role="alert" className="text-sm font-semibold text-warn">
          {error}
        </p>
      )}

      <div className="flex flex-wrap gap-2">
        <Button type="submit" className={buttonTap}>
          {pickByAge(ageMode, { kid: "Save my plan", adult: "Save plan" })}
        </Button>
        {canCancel && (
          <Button variant="secondary" type="button" className={buttonTap} onClick={onCancel}>
            {pickByAge(ageMode, { kid: "Not now", adult: "Cancel" })}
          </Button>
        )}
      </div>
    </form>
  );
}
