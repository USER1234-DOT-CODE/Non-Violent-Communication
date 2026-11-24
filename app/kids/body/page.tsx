"use client";

import Link from "next/link";
import { useEffect, useState, type KeyboardEvent, type ReactNode } from "react";
import { Card, Page, PageHeader, Steps } from "@/components/ui";
import { markComplete } from "@/lib/progress";
import { speak, stopSpeaking } from "@/lib/speech";
import {
  BODY_QUESTION,
  BREATH_COUNT,
  BREATH_INTRO,
  BREATH_PHASE_MS,
  BREATH_PHASES,
  KIND_ENDING,
  WEATHER,
  WEATHER_QUESTION,
  type BodyPartId,
} from "../data";
import { PipBubble } from "../kid-ui";

type Step = "spots" | "weather" | "breathe-intro" | "breathe" | "end";
const STEP_NUMBER: Record<Step, number> = { spots: 0, weather: 1, "breathe-intro": 2, breathe: 2, end: 3 };

/** One tappable part of the body drawing. Works with mouse, touch and keyboard. */
function BodyPart({
  label,
  selected,
  onToggle,
  children,
}: {
  label: string;
  selected: boolean;
  onToggle: () => void;
  children: ReactNode;
}) {
  function onKeyDown(e: KeyboardEvent<SVGGElement>) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onToggle();
    }
  }
  return (
    <g
      role="button"
      tabIndex={0}
      aria-label={label}
      aria-pressed={selected}
      onClick={onToggle}
      onKeyDown={onKeyDown}
      className={`cursor-pointer stroke-[4] transition-colors ${
        selected ? "fill-accent-soft stroke-accent" : "fill-surface-2 stroke-primary"
      }`}
    >
      {children}
    </g>
  );
}

export default function BodyCheckIn() {
  const [step, setStep] = useState<Step>("spots");
  const [spots, setSpots] = useState<BodyPartId[]>([]);
  const [weatherId, setWeatherId] = useState<string | null>(null);
  const [breathIndex, setBreathIndex] = useState(0);

  const weather = WEATHER.find((w) => w.id === weatherId);
  const phase = BREATH_PHASES[breathIndex] ?? BREATH_PHASES[0];

  // Pip's words for this screen. This is both shown and read aloud.
  let prompt = BODY_QUESTION;
  if (step === "weather") prompt = weather ? `${weather.line} Thanks for telling me.` : WEATHER_QUESTION;
  if (step === "breathe-intro") prompt = BREATH_INTRO;
  if (step === "breathe") prompt = phase.say;
  if (step === "end") prompt = KIND_ENDING;

  // Auto-read each new screen. Reading stops when the screen changes or the page closes.
  useEffect(() => {
    speak(prompt);
    return () => stopSpeaking();
  }, [prompt]);

  // Balloon breaths: move to the next phase after a fixed time.
  useEffect(() => {
    if (step !== "breathe") return;
    const timer = window.setTimeout(() => {
      if (breathIndex + 1 >= BREATH_PHASES.length) {
        setStep("end");
      } else {
        setBreathIndex(breathIndex + 1);
      }
    }, BREATH_PHASE_MS);
    return () => window.clearTimeout(timer);
  }, [step, breathIndex]);

  // Finishing the activity counts as complete.
  useEffect(() => {
    if (step === "end") markComplete("kids/body");
  }, [step]);

  function toggleSpot(id: BodyPartId) {
    setSpots((cur) => (cur.includes(id) ? cur.filter((s) => s !== id) : [...cur, id]));
  }

  function startOver() {
    setSpots([]);
    setWeatherId(null);
    setBreathIndex(0);
    setStep("spots");
  }

  const isGrown = step === "breathe" ? phase.grow : false;
  const breathNumber = Math.floor(breathIndex / 2) + 1;

  return (
    <Page>
      <PageHeader title="Body check-in" emoji="🧍" back="/kids" />
      <Steps current={STEP_NUMBER[step]} total={4} />

      <PipBubble text={prompt} />

      {step === "spots" && (
        <>
          <Card className="mt-5">
            <svg viewBox="0 0 200 300" className="mx-auto h-72 w-auto max-w-full" role="group" aria-label="Body drawing">
              <BodyPart label="Head" selected={spots.includes("head")} onToggle={() => toggleSpot("head")}>
                <circle cx="100" cy="42" r="32" />
              </BodyPart>
              <BodyPart label="Chest" selected={spots.includes("chest")} onToggle={() => toggleSpot("chest")}>
                <rect x="68" y="86" width="64" height="56" rx="18" />
              </BodyPart>
              <BodyPart label="Tummy" selected={spots.includes("tummy")} onToggle={() => toggleSpot("tummy")}>
                <rect x="72" y="146" width="56" height="44" rx="18" />
              </BodyPart>
              <BodyPart label="Arms" selected={spots.includes("arms")} onToggle={() => toggleSpot("arms")}>
                <rect x="34" y="92" width="26" height="110" rx="13" />
                <rect x="140" y="92" width="26" height="110" rx="13" />
              </BodyPart>
              <BodyPart label="Legs" selected={spots.includes("legs")} onToggle={() => toggleSpot("legs")}>
                <rect x="70" y="194" width="26" height="100" rx="13" />
                <rect x="104" y="194" width="26" height="100" rx="13" />
              </BodyPart>
            </svg>
            <p className="mt-2 text-center text-lg font-bold">
              {spots.length === 0 ? "👆 Tap a part" : `${spots.length} picked`}
            </p>
          </Card>

          <button
            type="button"
            onClick={() => setStep("weather")}
            className="mt-6 flex min-h-24 w-full items-center justify-center gap-3 rounded-3xl bg-primary text-2xl font-extrabold text-primary-ink transition active:scale-95"
          >
            Next <span aria-hidden>➡️</span>
          </button>
          <p className="mt-2 text-center text-sm text-muted">No part to pick? That&apos;s okay too.</p>
        </>
      )}

      {step === "weather" && (
        <>
          <div role="group" aria-label="Pick your feelings weather" className="mt-5 grid grid-cols-2 gap-3">
            {WEATHER.map((w) => {
              const isPicked = weatherId === w.id;
              return (
                <button
                  key={w.id}
                  type="button"
                  aria-pressed={isPicked}
                  aria-label={w.label}
                  onClick={() => setWeatherId(w.id)}
                  className={`flex min-h-36 flex-col items-center justify-center gap-2 rounded-3xl border-4 bg-surface p-3 transition active:scale-95 ${
                    isPicked ? "border-ink bg-primary-soft" : "border-line"
                  }`}
                >
                  <span aria-hidden className="text-6xl leading-none">
                    {w.emoji}
                  </span>
                  <span className="text-lg font-extrabold">{w.label}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            disabled={!weatherId}
            onClick={() => setStep("breathe-intro")}
            className="mt-6 flex min-h-24 w-full items-center justify-center gap-3 rounded-3xl bg-primary text-2xl font-extrabold text-primary-ink transition active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Next <span aria-hidden>➡️</span>
          </button>
        </>
      )}

      {(step === "breathe-intro" || step === "breathe") && (
        <Card className="mt-5 text-center">
          <p aria-hidden className="text-6xl">
            🎈
          </p>
          <div className="mx-auto flex h-56 items-center justify-center">
            <div
              aria-hidden
              className={`h-40 w-40 rounded-full bg-primary-soft transition-transform duration-[4000ms] ease-in-out motion-reduce:transition-none ${
                isGrown ? "scale-100" : "scale-50"
              }`}
            />
          </div>

          {step === "breathe" ? (
            <p className="mt-2 text-xl font-extrabold" aria-live="polite">
              {phase.grow ? "Breathe in 🌬️" : "Breathe out 💨"}
              <span className="block text-base font-bold text-muted">
                Breath {breathNumber} of {BREATH_COUNT}
              </span>
            </p>
          ) : (
            <button
              type="button"
              onClick={() => {
                setBreathIndex(0);
                setStep("breathe");
              }}
              className="mt-2 flex min-h-24 w-full items-center justify-center gap-3 rounded-3xl bg-primary text-2xl font-extrabold text-primary-ink transition active:scale-95"
            >
              Start <span aria-hidden>🎈</span>
            </button>
          )}
        </Card>
      )}

      {step === "end" && (
        <Card className="mt-5 text-center">
          <p aria-hidden className="text-6xl">
            🌈💛
          </p>
          <div className="mt-6 flex flex-col gap-3">
            <button
              type="button"
              onClick={startOver}
              className="flex min-h-20 w-full items-center justify-center gap-3 rounded-3xl bg-primary px-4 text-2xl font-extrabold text-primary-ink transition active:scale-95"
            >
              <span aria-hidden>🔁</span> Check in again
            </button>
            <Link
              href="/kids"
              className="flex min-h-20 w-full items-center justify-center gap-3 rounded-3xl border-2 border-line bg-surface px-4 text-2xl font-extrabold text-ink transition active:scale-95"
            >
              <span aria-hidden>🏠</span> Kids corner
            </Link>
          </div>
        </Card>
      )}
    </Page>
  );
}
