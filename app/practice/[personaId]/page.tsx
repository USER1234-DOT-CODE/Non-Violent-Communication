"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { Button, Card, Page, PageHeader } from "@/components/ui";
import { CoachingPanel, SafetyPanel } from "@/components/coaching";
import { COMPONENTS } from "@/lib/nvc-data";
import { useAgeMode, type AgeMode } from "@/lib/age-mode";
import { useProgress } from "@/lib/progress";
import { personaById, type Persona } from "@/lib/ai/personas";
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

function PracticeChat({ persona, ageMode }: { persona: Persona; ageMode: AgeMode }) {
  const { markComplete } = useProgress();
  const opening: Msg = { role: "assistant", content: persona.openingLine };

  const [history, setHistory] = useState<Msg[]>([opening]);
  const [draft, setDraft] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [safety, setSafety] = useState<SafetyNotice | null>(null);
  const [mode, setMode] = useState<"ai" | "demo" | null>(null);
  const [bannerOpen, setBannerOpen] = useState(true);
  const [reflecting, setReflecting] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  const learnerCount = history.filter((m) => m.role === "user").length;
  const locked = safety !== null;

  // Keep the newest message in view, above the pinned input.
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [history.length, sending, error, safety, reflecting]);

  async function requestReply(thread: Msg[]) {
    setSending(true);
    setError(null);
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
      setHistory([
        ...thread.slice(0, -1),
        { ...latest, coaching: data.data.coaching, coachMode: data.mode },
        { role: "assistant", content: data.data.reply },
      ]);
      setMode(data.mode);
    } catch {
      setError("Couldn't reach the practice partner. Check your connection and try again.");
    } finally {
      setSending(false);
    }
  }

  function send() {
    const text = draft.trim();
    if (!text || sending || locked) return;
    const thread: Msg[] = [...history, { role: "user", content: text }];
    setHistory(thread);
    setDraft("");
    setReflecting(false);
    void requestReply(thread);
  }

  function onKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      send();
    }
  }

  function startOver() {
    setHistory([opening]);
    setDraft("");
    setError(null);
    setSafety(null);
    setReflecting(false);
  }

  function endAndReflect() {
    markComplete(`practice/${persona.id}`);
    setReflecting(true);
  }

  const wins = Array.from(
    new Set(history.flatMap((m) => (m.role === "user" && m.coaching ? [m.coaching.encouragement] : []))),
  ).slice(0, 3);

  return (
    <Page>
      <PageHeader title={persona.name} emoji={persona.emoji} subtitle={persona.relationship} back="/practice" />
      <p className="mb-4 text-xs text-muted">This conversation isn&apos;t saved. It disappears when you leave.</p>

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

      <div className="mt-4 flex flex-wrap gap-2">
        {learnerCount >= 3 && !locked && (
          <Button variant="accent" onClick={endAndReflect}>
            End &amp; reflect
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

      {reflecting && (
        <Card className="mt-5 border-good">
          <p role="status" className="font-extrabold">
            🌟 Your reflection
          </p>
          <p className="mt-1 text-sm text-muted">
            You practiced {learnerCount} {learnerCount === 1 ? "time" : "times"}. Here is what went well:
          </p>
          <ul className="mt-2 list-inside list-disc space-y-1 text-sm">
            {wins.length > 0 ? (
              wins.map((w) => <li key={w}>{w}</li>)
            ) : (
              <li>You stuck with a hard conversation. That takes courage.</li>
            )}
          </ul>
          <p className="mt-3 text-sm">Try the same situation again with a different opening. It gets easier with practice.</p>
          <Button variant="secondary" className="mt-3" onClick={() => setReflecting(false)}>
            Keep chatting
          </Button>
        </Card>
      )}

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
            placeholder="Type what you would say…"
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
