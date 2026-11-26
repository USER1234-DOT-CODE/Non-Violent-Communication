"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { Button } from "@/components/ui";
import type { LessonPlan } from "../data";

type Screen =
  | { kind: "title"; plan: LessonPlan }
  | { kind: "step"; at: string; title: string; body: string }
  | { kind: "discussion"; questions: string[] };

function buildScreens(plan: LessonPlan): Screen[] {
  return [
    { kind: "title", plan },
    ...plan.steps.map((s) => ({ kind: "step" as const, at: s.at, title: s.title, body: s.body })),
    { kind: "discussion", questions: plan.discussion },
  ];
}

function formatTime(total: number) {
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

/**
 * Full-screen presenter view for a projector. One step per screen. No auto-advance:
 * the timer only counts; the presenter moves on with Next, Back or the arrow keys.
 */
export function PresentMode({ plan }: { plan: LessonPlan }) {
  const screens = buildScreens(plan);
  const [index, setIndex] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(true);

  const last = screens.length - 1;
  const next = useCallback(() => setIndex((i) => Math.min(i + 1, last)), [last]);
  const back = useCallback(() => setIndex((i) => Math.max(i - 1, 0)), []);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, [running]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        next();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        back();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, back]);

  const screen = screens[index];

  return (
    <div className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-background text-ink">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-surface px-4 py-3 md:px-8">
        <Link href="/grownups/lesson-plans" className="inline-flex min-h-11 items-center font-bold text-primary hover:underline">
          ← Exit presenter view
        </Link>
        <div className="flex flex-wrap items-center gap-3">
          <p className="text-base font-bold" role="timer" aria-label="Elapsed time">
            ⏱ {formatTime(seconds)}
          </p>
          <Button variant="secondary" onClick={() => setRunning((r) => !r)}>
            {running ? "Pause timer" : "Start timer"}
          </Button>
          <Button variant="ghost" onClick={() => setSeconds(0)}>
            Reset timer
          </Button>
        </div>
      </header>

      <main className="flex flex-1 flex-col justify-center px-6 py-8 md:px-16">
        <p className="mb-4 text-lg font-bold text-muted" aria-live="polite">
          Screen {index + 1} of {screens.length}
        </p>

        {screen.kind === "title" && (
          <section aria-labelledby="present-title">
            <h1 id="present-title" className="text-4xl font-extrabold leading-tight md:text-6xl">
              {screen.plan.title}
            </h1>
            <p className="mt-4 text-2xl font-bold text-primary md:text-3xl">
              {screen.plan.ages} · {screen.plan.minutes}
            </p>
            <p className="mt-8 text-2xl leading-snug md:text-3xl">{screen.plan.objective}</p>
          </section>
        )}

        {screen.kind === "step" && (
          <section aria-labelledby="present-step">
            <p className="text-2xl font-bold text-primary md:text-3xl">{screen.at}</p>
            <h1 id="present-step" className="mt-2 text-4xl font-extrabold leading-tight md:text-6xl">
              {screen.title}
            </h1>
            <p className="mt-8 text-2xl leading-relaxed md:text-4xl md:leading-snug">{screen.body}</p>
          </section>
        )}

        {screen.kind === "discussion" && (
          <section aria-labelledby="present-discussion">
            <h1 id="present-discussion" className="text-4xl font-extrabold md:text-6xl">
              Discussion
            </h1>
            <ol className="mt-8 list-decimal space-y-5 pl-8 text-2xl leading-snug md:text-4xl">
              {screen.questions.map((q) => (
                <li key={q}>{q}</li>
              ))}
            </ol>
          </section>
        )}
      </main>

      <footer className="sticky bottom-0 flex items-center justify-between gap-3 border-t border-line bg-surface px-4 py-4 md:px-8">
        <Button variant="secondary" onClick={back} disabled={index === 0} className="min-h-14 px-6 text-xl">
          ← Back
        </Button>
        <p className="hidden text-sm text-muted md:block">Use the left and right arrow keys</p>
        <Button onClick={next} disabled={index === last} className="min-h-14 px-6 text-xl">
          Next →
        </Button>
      </footer>
    </div>
  );
}
