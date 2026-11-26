"use client";

import { useCallback, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { CoachingPanel, SafetyPanel } from "@/components/coaching";
import { Celebration } from "@/components/celebrate";
import { Button, Card, Feedback, Page, PageHeader, ReadAloud } from "@/components/ui";
import { pickByAge, useAgeMode } from "@/lib/age-mode";
import { COMPONENTS, type ComponentId } from "@/lib/nvc-data";
import { useProgress } from "@/lib/progress";
import type { ApiResult, FeedbackResult } from "@/lib/ai/schemas";
import { drillById } from "../data";

type Tab = "free" | "steps";
type Parts = Record<ComponentId, string>;
type Ok = Extract<ApiResult<FeedbackResult>, { ok: true }>;
type Problem = Extract<ApiResult<FeedbackResult>, { ok: false }>;

const EMPTY_PARTS: Parts = { observation: "", feeling: "", need: "", request: "" };

/** Joins the four parts into one sentence. Missing parts are skipped. */
function combineParts(p: Parts): string {
  const obs = p.observation.trim();
  const feel = p.feeling.trim();
  const need = p.need.trim();
  const request = p.request.trim();

  let first = "";
  if (obs && feel) first = `When ${obs}, I feel ${feel}`;
  else if (obs) first = `When ${obs}`;
  else if (feel) first = `I feel ${feel}`;
  if (first && need) first += ` because I need ${need}`;
  if (first) first += ".";

  const second = request ? `Would you be willing to ${request}?` : "";
  return [first, second].filter(Boolean).join(" ");
}

/** Speaker button made big enough for kids (48px). ReadAloud itself is 36px. */
function KidSpeak({ text, label }: { text: string; label: string }) {
  return (
    <div className="shrink-0 [&>button]:h-12 [&>button]:w-12 [&>button]:text-xl">
      <ReadAloud text={text} label={label} />
    </div>
  );
}

export default function DrillPage() {
  const { drillId } = useParams<{ drillId: string }>();
  const drill = drillById(drillId);
  const { ageMode } = useAgeMode();
  const { markComplete } = useProgress();

  const [tab, setTab] = useState<Tab | null>(null);
  const [free, setFree] = useState("");
  const [parts, setParts] = useState<Parts>(EMPTY_PARTS);
  const [busy, setBusy] = useState(false);
  const [showExample, setShowExample] = useState(false);
  const [hintsShown, setHintsShown] = useState(0);
  const [firstTry, setFirstTry] = useState<Ok | null>(null);
  const [secondTry, setSecondTry] = useState<Ok | null>(null);
  const [problem, setProblem] = useState<Problem | null>(null);
  const [celebrate, setCelebrate] = useState(false);
  const finish = useCallback(() => setCelebrate(false), []);

  // Kid mode starts on step by step. The learner can switch tabs at any time.
  const activeTab: Tab = tab ?? (ageMode === "kid" ? "steps" : "free");
  const combined = combineParts(parts);
  const attempt = activeTab === "free" ? free.trim() : combined.trim();
  const isKid = ageMode === "kid";
  const stopped = problem?.error === "safety" && !!problem.safety;
  const big = isKid ? "min-h-12! px-5 text-lg" : "";

  if (!drill) {
    return (
      <Page>
        <PageHeader title="Drill not found" emoji="🔎" back="/drills" />
        <p className="text-muted">
          That drill doesn’t exist. <Link href="/drills" className="font-bold text-primary underline">Pick another one</Link>.
        </p>
      </Page>
    );
  }

  const setPart = (id: ComponentId, value: string) => setParts((prev) => ({ ...prev, [id]: value }));

  /** First press gives the first coaching. Second press gives the second, and only then the drill is complete. */
  async function getCoaching() {
    if (!drill || !attempt || busy || secondTry) return;
    setBusy(true);
    setProblem(null);
    try {
      const res = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: `${drill.blame} Context: ${drill.context}`,
          attempt,
          ageMode,
        }),
      });
      const json = (await res.json()) as ApiResult<FeedbackResult>;
      if (!json.ok) {
        setProblem(json);
        return;
      }
      if (!firstTry) {
        setFirstTry(json);
      } else {
        setSecondTry(json);
        markComplete(`drills/${drill.id}`);
        setCelebrate(true);
      }
    } catch {
      setProblem({ ok: false, error: "Something went wrong getting coaching. Check your connection and try again." });
    } finally {
      setBusy(false);
    }
  }

  const tabClass = (t: Tab) =>
    `${isKid ? "min-h-12" : "min-h-11"} flex-1 rounded-xl px-3 font-bold transition ${
      activeTab === t ? "bg-primary text-primary-ink" : "text-muted hover:bg-surface-2 hover:text-ink"
    }`;

  const instructions = isKid
    ? "Read the sentence. Then rewrite it using four parts: what you saw, how you feel, what matters to you, and what you'd like."
    : "Rewrite the sentence as an honest, connecting one. Use what you saw, how you feel, what you need, and a clear request.";

  const hintsLeft = drill.hints.length - hintsShown;

  return (
    <Page>
      <PageHeader title={drill.title} emoji={drill.emoji} back="/drills" subtitle={isKid ? undefined : "Translation drill"} />

      <Card>
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-wide text-muted">Blaming sentence</p>
            <p className="mt-1 text-xl font-extrabold">“{drill.blame}”</p>
          </div>
          {isKid ? <KidSpeak text={drill.blame} label="Read the sentence aloud" /> : <ReadAloud text={drill.blame} label="Read the sentence aloud" />}
        </div>
        <p className="mt-3 text-sm text-muted">{drill.context}</p>

        <div className="mt-4 flex items-start justify-between gap-3 rounded-xl bg-surface-2 p-3 text-sm">
          <p>{instructions}</p>
          {isKid && <KidSpeak text={instructions} label="Read the instructions aloud" />}
        </div>
      </Card>

      <div role="tablist" aria-label="How do you want to answer?" className="mt-6 flex gap-1 rounded-2xl border border-line bg-surface p-1">
        <button id="tab-free" role="tab" type="button" aria-selected={activeTab === "free"} aria-controls="panel-answer" onClick={() => setTab("free")} className={tabClass("free")}>
          ✍️ Free write
        </button>
        <button id="tab-steps" role="tab" type="button" aria-selected={activeTab === "steps"} aria-controls="panel-answer" onClick={() => setTab("steps")} className={tabClass("steps")}>
          🪜 Step by step
        </button>
      </div>

      <section id="panel-answer" role="tabpanel" aria-labelledby={activeTab === "free" ? "tab-free" : "tab-steps"} className="mt-4">
        {activeTab === "free" ? (
          <div>
            <label htmlFor="drill-free" className="mb-2 block font-bold">
              Your version
            </label>
            <textarea
              id="drill-free"
              value={free}
              onChange={(e) => setFree(e.target.value)}
              rows={4}
              maxLength={1200}
              placeholder="Write your connecting sentence here."
              className="w-full rounded-xl border border-line bg-surface p-3 text-base text-ink placeholder:text-muted focus:border-primary focus:outline-none"
            />
            <ul className="mt-3 space-y-1 rounded-xl bg-surface-2 p-3 text-sm text-muted">
              {COMPONENTS.map((c) => (
                <li key={c.id}>
                  <span className="font-bold text-ink">
                    {c.emoji} {isKid ? c.kidLabel : c.label}:
                  </span>{" "}
                  {drill.partHints[c.id]}
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <div className="space-y-4">
            {COMPONENTS.map((c) => {
              const inputId = `drill-${c.id}`;
              const hintId = `drill-${c.id}-hint`;
              return (
                <div key={c.id}>
                  <label htmlFor={inputId} className="mb-1 block font-bold">
                    {c.emoji} {isKid ? c.kidLabel : c.label}
                  </label>
                  <div className="flex items-start gap-2">
                    <textarea
                      id={inputId}
                      value={parts[c.id]}
                      onChange={(e) => setPart(c.id, e.target.value)}
                      rows={2}
                      maxLength={300}
                      aria-describedby={hintId}
                      className="min-h-11 w-full rounded-xl border border-line bg-surface p-3 text-base text-ink placeholder:text-muted focus:border-primary focus:outline-none"
                    />
                    {isKid && <KidSpeak text={drill.partHints[c.id]} label={`Read the hint for ${c.kidLabel} aloud`} />}
                  </div>
                  <p id={hintId} className="mt-1 text-sm text-muted">
                    {drill.partHints[c.id]}
                  </p>
                </div>
              );
            })}

            <div className="rounded-xl border border-dashed border-primary bg-primary-soft p-3" aria-live="polite">
              <p className="text-xs font-bold uppercase tracking-wide text-primary">Your sentence so far</p>
              <p className="mt-1">{combined || "Fill in the boxes above to see your sentence here."}</p>
            </div>
          </div>
        )}
      </section>

      {/* Hint ladder: one hint at a time, gentle to specific. */}
      {!secondTry && (
        <div className="mt-6">
          {hintsShown > 0 && (
            <ol className="mb-3 space-y-2" aria-live="polite">
              {drill.hints.slice(0, hintsShown).map((h, i) => (
                <li key={i} className="flex items-start gap-3 rounded-xl border border-line bg-surface-2 p-3 text-sm">
                  <span className="flex-1">
                    <span className="font-bold">Hint {i + 1} of 3:</span> {h}
                  </span>
                  {isKid && <KidSpeak text={h} label={`Read hint ${i + 1} aloud`} />}
                </li>
              ))}
            </ol>
          )}
          <Button variant="secondary" className={big} onClick={() => setHintsShown((n) => Math.min(n + 1, drill.hints.length))} disabled={hintsLeft <= 0}>
            {hintsLeft <= 0 ? "All 3 hints shown" : hintsShown === 0 ? "Need a hint?" : "Need another hint?"}
          </Button>
        </div>
      )}

      <div className="mt-4 flex flex-wrap gap-3">
        {!stopped && !firstTry && (
          <Button onClick={getCoaching} disabled={!attempt || busy} className={big}>
            {busy ? "Getting coaching…" : "Get coaching"}
          </Button>
        )}
        <Button variant="ghost" className={big} onClick={() => setShowExample((v) => !v)} aria-expanded={showExample}>
          {showExample ? "Hide example answer" : "Show an example answer"}
        </Button>
      </div>

      {busy && (
        <p role="status" className="mt-4 text-sm text-muted">
          Your coach is reading your sentence…
        </p>
      )}

      {showExample && (
        <div className="mt-4 rounded-xl border border-line bg-surface-2 p-4">
          <p className="text-xs font-bold uppercase tracking-wide text-muted">One example answer</p>
          <p className="mt-1">{drill.example}</p>
          {isKid && <KidSpeak text={drill.example} label="Read the example aloud" />}
        </div>
      )}

      {stopped && problem?.safety && <SafetyPanel safety={problem.safety} />}

      {problem && !stopped && (
        <Feedback tone="warn" title="Coaching isn't available right now.">
          <p role="alert">{problem.error}</p>
        </Feedback>
      )}

      {firstTry && (
        <section className="mt-6" aria-label="Your first try">
          <h2 className="mb-2 font-extrabold">Your first try</h2>
          {firstTry.mode === "demo" && <p className="mb-2 text-sm text-muted">Demo coach: add an API key to get real AI feedback.</p>}
          <CoachingPanel coaching={firstTry.data.coaching} mode={firstTry.mode} />
        </section>
      )}

      {firstTry && !secondTry && (
        <Card className="mt-6 border-primary">
          <p className="font-extrabold">Want to try once more with that in mind?</p>
          <p className="mt-1 text-sm text-muted">Your words are still in the boxes above, so you can change them.</p>
          <Button onClick={getCoaching} disabled={!attempt || busy} className={`mt-4 ${big}`}>
            {busy ? "Checking your new try…" : "Check my new try"}
          </Button>
        </Card>
      )}

      {firstTry && secondTry && (
        <section className="mt-6" aria-label="Your second try">
          <Card>
            <p className="font-extrabold">What changed</p>
            <ul className="mt-3 space-y-2 text-sm">
              {COMPONENTS.map((c) => {
                const before = firstTry.data.coaching[c.id].present;
                const now = secondTry.data.coaching[c.id].present;
                const name = isKid ? c.kidLabel : c.label;
                if (now && !before)
                  return (
                    <li key={c.id}>
                      <span aria-hidden>✅ </span>
                      <span className="font-bold">
                        {c.emoji} {name}:
                      </span>{" "}
                      Added on your second try.
                    </li>
                  );
                if (now)
                  return (
                    <li key={c.id}>
                      <span aria-hidden>✅ </span>
                      <span className="font-bold">
                        {c.emoji} {name}:
                      </span>{" "}
                      Still there.
                    </li>
                  );
                return (
                  <li key={c.id}>
                    <span aria-hidden>➕ </span>
                    <span className="font-bold">
                      {c.emoji} {name}:
                    </span>{" "}
                    Still missing. {secondTry.data.coaching[c.id].note}
                  </li>
                );
              })}
            </ul>
          </Card>
          <h2 className="mb-2 mt-6 font-extrabold">Your second try</h2>
          {secondTry.mode === "demo" && <p className="mb-2 text-sm text-muted">Demo coach: add an API key to get real AI feedback.</p>}
          <CoachingPanel coaching={secondTry.data.coaching} mode={secondTry.mode} />
        </section>
      )}

      <Celebration
        show={celebrate}
        onClose={finish}
        nextHref="/drills"
        nextLabel="More drills"
        message={pickByAge(ageMode, {
          kid: "You tried again, and your words got stronger!",
          adult: "Two tries is how the skill builds. Nice work.",
        })}
      />
    </Page>
  );
}
