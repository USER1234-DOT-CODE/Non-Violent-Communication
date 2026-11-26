"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { Page, PageHeader, Pill, ReadAloud } from "@/components/ui";
import { useAgeMode } from "@/lib/age-mode";
import { nextStep, unitProgress, unitsFor } from "@/lib/path";
import { useProgress } from "@/lib/progress";
import { useSettings } from "@/lib/settings";
import { canSpeak, speak } from "@/lib/speech";

/** The whole learning path as a friendly trail. Nothing is locked; the glowing step is only a suggestion. */
export default function PathPage() {
  const { ageMode } = useAgeMode();
  const isKid = ageMode === "kid";
  const { isDone } = useProgress();
  const { settings } = useSettings();

  const units = unitsFor(ageMode);
  const next = nextStep(ageMode, isDone);
  const nextId = next?.step.activityId;
  const totalSteps = units.reduce((n, u) => n + u.steps.length, 0);
  const doneSteps = units.reduce((n, u) => n + unitProgress(u, isDone).done, 0);

  const intro = isKid
    ? "Go in any order you like. The glowing step is a good one to try next."
    : "Go in any order you like. The highlighted step is only a suggestion.";

  // Kid screens read the main instruction aloud once, when the setting is on.
  const spoke = useRef(false);
  useEffect(() => {
    if (spoke.current || !isKid || !settings.autoRead || !canSpeak()) return;
    spoke.current = true;
    speak(intro);
  }, [intro, isKid, settings.autoRead]);

  return (
    <Page>
      <PageHeader title={isKid ? "My path" : "Learning path"} subtitle={intro} emoji="🗺️" />
      <p className="-mt-3 mb-6 text-sm font-bold text-muted">
        {doneSteps} of {totalSteps} steps done
      </p>

      <div className="space-y-6">
        {units.map((unit) => {
          const prog = unitProgress(unit, isDone);
          const title = isKid ? unit.kidTitle : unit.title;
          const goal = isKid ? unit.kidGoal : unit.goal;
          return (
            <section key={unit.id} aria-labelledby={`unit-${unit.id}`} className="rounded-3xl border border-line bg-surface p-5 shadow-sm">
              <div className="flex items-start gap-3">
                <span aria-hidden className={`leading-none ${isKid ? "text-5xl" : "text-4xl"}`}>
                  {unit.emoji}
                </span>
                <div className="min-w-0 flex-1">
                  <h2 id={`unit-${unit.id}`} className={`font-extrabold ${isKid ? "text-xl" : "text-lg"}`}>
                    {title}
                  </h2>
                  <p className="mt-1 text-muted">{goal}</p>
                  <p className="mt-2 text-sm font-bold text-primary">
                    {prog.done} of {prog.total} done
                  </p>
                </div>
                {isKid && <ReadAloud text={`${title}. ${goal}`} label={`Read ${title} aloud`} />}
              </div>

              <ol
                className={`relative mt-5 space-y-3 before:absolute before:bottom-5 before:top-5 before:w-1 before:-translate-x-1/2 before:rounded-full before:bg-line before:content-[''] ${
                  isKid ? "before:left-7" : "before:left-5"
                }`}
              >
                {unit.steps.map((step) => {
                  const done = isDone(step.activityId);
                  const isNext = step.activityId === nextId;
                  const stepTitle = isKid ? step.kidTitle ?? step.title : step.title;
                  return (
                    <li key={step.activityId} className={`relative ${isKid ? "pl-20" : "pl-14"}`}>
                      <span
                        aria-hidden
                        className={`absolute left-0 top-1/2 flex -translate-y-1/2 items-center justify-center rounded-full border-2 ${
                          isKid ? "h-14 w-14 text-2xl" : "h-10 w-10 text-lg"
                        } ${
                          done ? "border-good bg-good-soft text-good" : isNext ? "border-primary bg-primary text-primary-ink" : "border-line bg-surface"
                        }`}
                      >
                        {done ? "✓" : step.emoji}
                      </span>
                      <Link
                        href={step.href}
                        className={`group flex items-center gap-3 rounded-2xl border bg-surface shadow-sm transition hover:border-primary ${
                          isKid ? "min-h-16 p-4" : "min-h-14 p-3"
                        } ${isNext ? "border-primary ring-2 ring-primary" : "border-line"}`}
                      >
                        <span className="min-w-0 flex-1">
                          <span className={`block font-bold group-hover:text-primary ${isKid ? "text-lg" : ""}`}>{stepTitle}</span>
                          <span className="block text-sm text-muted">{step.minutes} min</span>
                        </span>
                        {isNext && <Pill tone="primary">{isKid ? "Try next" : "Next up"}</Pill>}
                        {done && <Pill tone="good">✓ Done</Pill>}
                      </Link>
                    </li>
                  );
                })}
              </ol>
            </section>
          );
        })}
      </div>
    </Page>
  );
}
