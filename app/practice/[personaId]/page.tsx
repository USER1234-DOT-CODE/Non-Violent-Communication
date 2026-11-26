"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";
import { Button, Card, Page, PageHeader, Pill } from "@/components/ui";
import { CoachingPanel, SafetyPanel } from "@/components/coaching";
import { Celebration } from "@/components/celebrate";
import { COMPONENTS } from "@/lib/nvc-data";
import { useAgeMode, type AgeMode } from "@/lib/age-mode";
import { useProgress } from "@/lib/progress";
import { personaById, type ChecklistPart, type Persona } from "@/lib/ai/personas";
import type { ApiResult, Coaching, PracticeReply, SafetyNotice } from "@/lib/ai/schemas";
import { KidCard } from "../kid-card";

type Msg = {
  role: "user" | "assistant";
  content: string;
  /** Attached to the learner's message once the partner has replied. */
  coaching?: Coaching;
  coachMode?: "ai" | "demo";
};

const MAX_HISTORY = 30; // matches the server limit
const MIN_TURNS_TO_REVIEW = 3;

export default function PracticeChatPage() {
  const { personaId } = useParams<{ personaId: string }>();
  const { ageMode } = useAgeMode();
  const persona = personaById(personaId);

  if (ageMode === "kid") {
    return (
      <Page>
        <PageHeader title="Practice partner" emoji="💬" back="/practice" />
        <KidCard />
      </Page>
    );
  }

  if (!persona || !persona.ages.some((a) => a === ageMode)) {
    return (
      <Page>
        <PageHeader title="Practice partner" back="/practice" />
        <Card>
          <p>We couldn&apos;t find that practice partner.</p>
          <Link href="/practice" className="mt-3 inline-block font-bold text-primary">
            See all practice partners →
          </Link>
        </Card>
      </Page>
    );
  }

  // Keyed by character so switching characters always starts a fresh chat.
  return <PracticeChat key={persona.id} persona={persona} ageMode={ageMode} />;
}

/** Always-visible AI disclosure. Teens also see where their practice lives. */
function Disclosure({ persona, ageMode }: { persona: Persona; ageMode: AgeMode }) {
  return (
    <div className="mb-4 space-y-1 rounded-xl bg-surface-2 p-3 text-sm">
      <p className="font-bold">
        {persona.name} is an AI character. It can make mistakes. Nothing you type is saved.
      </p>
      {ageMode === "teen" && <p className="text-muted">This practice is private to this device. A parent can&apos;t read it here.</p>}
    </div>
  );
}

function PracticeChat({ persona, ageMode }: { persona: Persona; ageMode: AgeMode }) {
  const { markComplete } = useProgress();
  const opening: Msg = { role: "assistant", content: persona.openingLine };

  const [started, setStarted] = useState(false);
  const [history, setHistory] = useState<Msg[]>([opening]);
  const [draft, setDraft] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [safety, setSafety] = useState<SafetyNotice | null>(null);
  const [mode, setMode] = useState<"ai" | "demo" | null>(null);
  const [bannerOpen, setBannerOpen] = useState(true);
  const [hint, setHint] = useState<string | null>(null);
  const [hintError, setHintError] = useState<string | null>(null);
  const [hinting, setHinting] = useState(false);
  const [ended, setEnded] = useState(false);
  const [celebrate, setCelebrate] = useState(false);
  const [reflection, setReflection] = useState(""); // local to this screen only, never sent or saved
  const endRef = useRef<HTMLDivElement>(null);

  const learnerCount = history.filter((m) => m.role === "user").length;
  const locked = safety !== null || ended;
  const turnsLeft = Math.max(0, persona.turnLimit - learnerCount);

  // Keep the newest message in view, above the pinned input.
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [history.length, sending, error, safety, hint, ended]);

  const finishSession = useCallback(() => {
    markComplete(`practice/${persona.id}`);
    setEnded(true);
    setCelebrate(true);
  }, [markComplete, persona.id]);

  const closeCelebration = useCallback(() => setCelebrate(false), []);

  async function requestReply(thread: Msg[]) {
    setSending(true);
    setError(null);
    setHint(null);
    try {
      const res = await fetch("/api/practice", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          personaId: persona.id,
          ageMode,
          history: thread.slice(-MAX_HISTORY).map((m) => ({ role: m.role, content: m.content })),
        }),
      });
      const data = (await res.json()) as ApiResult<PracticeReply>;
      if (!data.ok) {
        if (data.error === "safety" && data.safety) setSafety(data.safety);
        else setError(data.error || "Something went wrong. Please try again.");
        return;
      }
      const latest = thread[thread.length - 1];
      const next: Msg[] = [
        ...thread.slice(0, -1),
        { ...latest, coaching: data.data.coaching, coachMode: data.mode },
        { role: "assistant", content: data.data.reply },
      ];
      setHistory(next);
      setMode(data.mode);
      if (next.filter((m) => m.role === "user").length >= persona.turnLimit) finishSession();
    } catch {
      setError("Couldn't reach the practice partner. Check your connection and try again.");
    } finally {
      setSending(false);
    }
  }

  async function askForHint() {
    if (hinting || sending || locked) return;
    setHinting(true);
    setHint(null);
    setHintError(null);
    try {
      const res = await fetch("/api/hint", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          personaId: persona.id,
          ageMode,
          history: history.slice(-MAX_HISTORY).map((m) => ({ role: m.role, content: m.content })),
        }),
      });
      const data = (await res.json()) as ApiResult<{ hint: string }>;
      if (!data.ok) {
        if (data.error === "safety" && data.safety) setSafety(data.safety);
        else setHintError(data.error || "No nudge this time. Try again in a moment.");
        return;
      }
      setHint(data.data.hint);
    } catch {
      setHintError("Couldn't get a nudge. Check your connection and try again.");
    } finally {
      setHinting(false);
    }
  }

  function send() {
    const text = draft.trim();
    if (!text || sending || locked) return;
    const thread: Msg[] = [...history, { role: "user", content: text }];
    setHistory(thread);
    setDraft("");
    void requestReply(thread);
  }

  function onKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      send();
    }
  }

  function startOver() {
    setStarted(false);
    setHistory([opening]);
    setDraft("");
    setError(null);
    setSafety(null);
    setHint(null);
    setHintError(null);
    setEnded(false);
    setCelebrate(false);
    setReflection("");
  }

  const seen = (part: ChecklistPart) => history.some((m) => m.role === "user" && m.coaching?.[part].present);

  const wins = Array.from(
    new Set(history.flatMap((m) => (m.role === "user" && m.coaching ? [m.coaching.encouragement] : []))),
  ).slice(0, 3);

  const nextChecklistItem = persona.successChecklist.find((item) => !seen(item.part));

  if (!started) {
    return (
      <Page>
        <PageHeader title={persona.name} emoji={persona.emoji} subtitle={persona.relationship} back="/practice" />
        <Disclosure persona={persona} ageMode={ageMode} />
        <Card>
          <p className="text-sm">
            <span className="font-bold">Who you&apos;re talking to: </span>
            {persona.name}, your {persona.relationship.toLowerCase()}.
          </p>
          <p className="mt-2 text-sm">
            <span className="font-bold">Situation: </span>
            {persona.situation}
          </p>
          <p className="mt-2 text-sm">
            <span className="font-bold">Your goal: </span>
            {persona.goal}
          </p>
          <p className="mt-3 text-sm font-bold">Success looks like:</p>
          <ul className="mt-1 list-inside list-disc space-y-1 text-sm">
            {persona.successChecklist.map((item) => (
              <li key={item.text}>{item.text}</li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-muted">
            The practice runs for up to {persona.turnLimit} of your replies, then wraps up with a short summary.
          </p>
        </Card>
        <Button className="mt-5 w-full" onClick={() => setStarted(true)}>
          Start the conversation
        </Button>
      </Page>
    );
  }

  return (
    <Page>
      <PageHeader title={persona.name} emoji={persona.emoji} subtitle={persona.relationship} back="/practice" />
      <Disclosure persona={persona} ageMode={ageMode} />

      {mode === "demo" && bannerOpen && (
        <div role="status" className="mb-4 flex items-start gap-3 rounded-xl border border-warn bg-warn-soft p-3 text-sm">
          <p className="flex-1">
            Demo mode: replies are scripted. Add an ANTHROPIC_API_KEY to talk to the real AI partner.
          </p>
          <button
            type="button"
            onClick={() => setBannerOpen(false)}
            aria-label="Dismiss demo notice"
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg font-bold hover:bg-surface-2"
          >
            ✕
          </button>
        </div>
      )}

      <Card>
        <p className="text-sm">
          <span className="font-bold">Situation: </span>
          {persona.situation}
        </p>
        <p className="mt-2 text-sm">
          <span className="font-bold">Your goal: </span>
          {persona.goal}
        </p>
        <details className="mt-3 rounded-xl bg-surface-2 p-3 text-sm">
          <summary className="flex min-h-11 cursor-pointer items-center font-bold">Hint: the four parts</summary>
          <ul className="mt-1 space-y-1.5">
            {COMPONENTS.map((c) => (
              <li key={c.id}>
                <span aria-hidden>{c.emoji}</span> <span className="font-bold">{c.label}:</span> {c.short}
              </li>
            ))}
          </ul>
        </details>
      </Card>

      {!ended && (
        <p className="mt-3 text-sm text-muted" aria-live="polite">
          Your replies: {learnerCount} of {persona.turnLimit}. {turnsLeft > 0 ? `${turnsLeft} left.` : ""}
        </p>
      )}

      <div className="mt-3 flex flex-wrap gap-2">
        {!locked && (
          <Button variant="primary" onClick={askForHint} disabled={hinting || sending}>
            {hinting ? "Finding a nudge…" : "Give me a nudge"}
          </Button>
        )}
        {learnerCount >= MIN_TURNS_TO_REVIEW && !locked && (
          <Button variant="accent" onClick={finishSession} disabled={sending}>
            End &amp; review
          </Button>
        )}
        <Button variant="secondary" onClick={startOver}>
          Start over
        </Button>
      </div>

      <ol className="mt-5 space-y-5" aria-label="Conversation">
        {history.map((m, i) => (
          <li key={i} className={`flex flex-col ${m.role === "user" ? "items-end" : "items-start"}`}>
            <p className="mb-1 text-xs font-bold text-muted">{m.role === "user" ? "You" : persona.name}</p>
            <div
              className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-2.5 leading-relaxed ${
                m.role === "user" ? "rounded-br-sm bg-primary text-primary-ink" : "rounded-bl-sm border border-line bg-surface"
              }`}
            >
              {m.content}
            </div>
            {m.coaching && (
              <details open className="mt-2 w-full max-w-[85%]">
                <summary className="flex min-h-11 cursor-pointer items-center text-sm font-bold text-muted hover:text-ink">
                  See coaching ▾
                </summary>
                <CoachingPanel coaching={m.coaching} mode={m.coachMode} />
              </details>
            )}
          </li>
        ))}
      </ol>

      {sending && (
        <div role="status" className="mt-5 flex items-center gap-2 text-sm text-muted">
          <span>{persona.name} is thinking…</span>
          <span className="inline-flex gap-1" aria-hidden>
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className="h-2 w-2 animate-bounce rounded-full bg-muted"
                style={{ animationDelay: `${i * 150}ms` }}
              />
            ))}
          </span>
        </div>
      )}

      {hint && (
        <div role="status" className="mt-5 rounded-xl border-l-4 border-primary bg-primary-soft p-4 text-sm">
          <p>
            <span className="font-bold">Nudge: </span>
            {hint}
          </p>
          <p className="mt-1 text-xs text-muted">Answer in your own words. The nudge isn&apos;t a script.</p>
        </div>
      )}

      {hintError && (
        <p role="status" className="mt-5 text-sm text-muted">
          {hintError}
        </p>
      )}

      {error && (
        <div role="alert" className="mt-5 rounded-xl border-l-4 border-warn bg-warn-soft p-4 text-sm">
          <p className="font-bold">{error}</p>
          <Button variant="secondary" className="mt-3" onClick={() => requestReply(history)} disabled={sending}>
            Retry
          </Button>
        </div>
      )}

      {safety && (
        <div className="mt-5 space-y-3">
          <SafetyPanel safety={safety} />
          <Button variant="secondary" onClick={startOver}>
            Start over
          </Button>
        </div>
      )}

      {ended && !safety && (
        <Card className="mt-5 border-good">
          <h2 className="text-lg font-extrabold">🌟 Session summary</h2>
          <p className="mt-1 text-sm text-muted">
            You practiced {learnerCount} {learnerCount === 1 ? "time" : "times"}.
          </p>

          <p className="mt-4 text-sm font-bold">Your checklist</p>
          <ul className="mt-2 space-y-2 text-sm">
            {persona.successChecklist.map((item) => {
              const got = seen(item.part);
              return (
                <li key={item.text} className="flex flex-wrap items-center gap-2">
                  <span aria-hidden>{got ? "✅" : "➕"}</span>
                  <span className="flex-1">{item.text}</span>
                  <Pill tone={got ? "good" : "neutral"}>{got ? "Seen" : "Not yet"}</Pill>
                </li>
              );
            })}
          </ul>

          <p className="mt-4 text-sm">
            <span className="font-bold">One strength: </span>
            {wins[0] ?? "You stuck with a hard conversation. That takes courage."}
          </p>
          <p className="mt-2 text-sm">
            <span className="font-bold">One thing to try next time: </span>
            {nextChecklistItem
              ? `${nextChecklistItem.text}.`
              : "Run the same situation again with a different opening."}
          </p>

          <label htmlFor="practice-reflection" className="mt-4 block text-sm font-bold">
            What will you try in real life?
          </label>
          <textarea
            id="practice-reflection"
            value={reflection}
            onChange={(e) => setReflection(e.target.value)}
            rows={3}
            maxLength={500}
            className="mt-1 w-full resize-none rounded-xl border border-line bg-surface px-3 py-2 text-base text-ink placeholder:text-muted"
            placeholder="A sentence or two, in your own words"
          />
          <p className="mt-1 text-xs text-muted">Only on this screen. It isn&apos;t saved.</p>

          <Button variant="secondary" className="mt-4" onClick={startOver}>
            Practice again
          </Button>
        </Card>
      )}

      <Celebration
        show={celebrate}
        title="Practice complete"
        emoji="🌟"
        onClose={closeCelebration}
        nextHref="/practice"
        nextLabel="Practice with someone else"
      />

      <div ref={endRef} className="scroll-mb-72" />

      <div className="sticky bottom-20 z-10 -mx-4 mt-6 border-t border-line bg-background/95 px-4 pb-3 pt-3 backdrop-blur sm:bottom-0">
        <form
          className="mx-auto flex max-w-3xl items-end gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            send();
          }}
        >
          <label htmlFor="practice-input" className="sr-only">
            Your reply to {persona.name}
          </label>
          <textarea
            id="practice-input"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={onKeyDown}
            disabled={locked}
            rows={2}
            maxLength={1200}
            placeholder={ended ? "This practice is finished." : "Type what you would say…"}
            className="min-h-11 flex-1 resize-none rounded-xl border border-line bg-surface px-3 py-2 text-base text-ink placeholder:text-muted disabled:opacity-50"
          />
          <Button type="submit" disabled={locked || sending || !draft.trim()} className="self-stretch">
            Send
          </Button>
        </form>
        <p className="mx-auto mt-2 max-w-3xl text-xs text-muted">Enter sends. Shift+Enter adds a new line.</p>
      </div>
    </Page>
  );
}
