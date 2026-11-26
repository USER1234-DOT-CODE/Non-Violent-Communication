"use client";

import { useCallback, useEffect, useState } from "react";
import { Celebration } from "@/components/celebrate";
import { Page, PageHeader, Steps } from "@/components/ui";
import { feelingById } from "@/lib/nvc-data";
import { markComplete } from "@/lib/progress";
import { useSettings } from "@/lib/settings";
import { speak, stopSpeaking } from "@/lib/speech";
import {
  TOGETHER_CELEBRATION,
  TOGETHER_FEELING_IDS,
  TOGETHER_INTRO,
  TOGETHER_MOMENTS,
  TOGETHER_REQUESTS,
  TOGETHER_STEPS,
} from "../data";
import { PipBubble } from "../kid-ui";

/** Fills the "___" blanks in order with the feeling and the need the pair chose. */
function fillBlanks(text: string, feeling: string | undefined, need: string | undefined) {
  let out = text.replace("___", feeling ?? "___");
  out = out.replace("___", need ?? "___");
  return out;
}

export default function DoItTogether() {
  const { settings } = useSettings();
  const [stepIndex, setStepIndex] = useState(0);
  const [momentId, setMomentId] = useState<string | null>(null);
  const [feelingId, setFeelingId] = useState<string | null>(null);
  const [requestIndex, setRequestIndex] = useState<number | null>(null);
  const [finished, setFinished] = useState(false);

  const step = TOGETHER_STEPS[stepIndex];
  const moment = TOGETHER_MOMENTS.find((m) => m.id === momentId);
  const feeling = feelingId ? feelingById(feelingId) : undefined;
  const isLast = stepIndex + 1 >= TOGETHER_STEPS.length;

  const canNext =
    step.id === "moment" ? !!momentId : step.id === "feeling" ? !!feelingId : step.id === "request" ? requestIndex !== null : true;

  // Pip's words for this screen. Shown in the bubble and read aloud when autoRead is on.
  let speech = stepIndex === 0 ? `${TOGETHER_INTRO} ${step.say}` : step.say;
  if (step.id === "feeling" && feeling) {
    speech = `Were you feeling ${feeling.kidWord} because you needed ${moment?.need ?? "something important"}?`;
  }
  if (finished) speech = TOGETHER_CELEBRATION;

  // Read the main instruction when a screen opens (only when the setting is on).
  useEffect(() => {
    if (settings.autoRead) speak(speech);
    return () => stopSpeaking();
  }, [speech, settings.autoRead]);

  // Finishing the activity counts as complete.
  useEffect(() => {
    if (finished) markComplete("kids/together");
  }, [finished]);

  function next() {
    if (isLast) {
      setFinished(true);
    } else {
      setStepIndex(stepIndex + 1);
    }
  }

  const restart = useCallback(() => {
    setStepIndex(0);
    setMomentId(null);
    setFeelingId(null);
    setRequestIndex(null);
    setFinished(false);
  }, []);

  return (
    <Page>
      <PageHeader title="Do it together" emoji="🤝" back="/kids" />
      <Steps current={finished ? TOGETHER_STEPS.length - 1 : stepIndex} total={TOGETHER_STEPS.length} />

      <PipBubble text={speech} />

      {!finished && (
        <>
          {step.passPhone && (
            <div role="status" className="mt-5 flex items-center gap-3 rounded-3xl bg-warn-soft p-4">
              <span aria-hidden className="shrink-0 text-4xl">
                📱➡️
              </span>
              <p className="text-xl font-extrabold">{step.passPhone}</p>
            </div>
          )}

          <div className="mt-5 flex flex-col gap-3">
            {step.roles.map((role) => (
              <div
                key={role.label}
                className={`flex items-center gap-4 rounded-3xl p-4 ${role.who === "kid" ? "bg-accent-soft" : "bg-primary-soft"}`}
              >
                <span aria-hidden className="shrink-0 text-4xl">
                  {role.who === "kid" ? "🧒" : "🧑"}
                </span>
                <div className="flex-1">
                  <p className="text-sm font-extrabold uppercase tracking-wide text-muted">{role.label}</p>
                  <p className="text-xl font-bold leading-snug">
                    {step.id === "feeling" ? fillBlanks(role.text, feeling?.kidWord, moment?.need) : role.text}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {step.id === "moment" && (
            <div role="group" aria-label="Pick a moment" className="mt-5 grid grid-cols-2 gap-3">
              {TOGETHER_MOMENTS.map((m) => {
                const isPicked = momentId === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    aria-pressed={isPicked}
                    onClick={() => setMomentId(m.id)}
                    className={`flex min-h-36 flex-col items-center justify-center gap-2 rounded-3xl border-4 bg-surface p-3 transition active:scale-95 ${
                      isPicked ? "border-ink bg-primary-soft" : "border-line"
                    }`}
                  >
                    <span aria-hidden className="text-5xl leading-none">
                      {m.emoji}
                    </span>
                    <span className="text-lg font-extrabold">{m.label}</span>
                  </button>
                );
              })}
            </div>
          )}

          {step.id === "feeling" && (
            <div role="group" aria-label="Pick a face" className="mt-5 grid grid-cols-2 gap-3">
              {TOGETHER_FEELING_IDS.map((id) => {
                const f = feelingById(id);
                if (!f) return null;
                const isPicked = feelingId === id;
                return (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={isPicked}
                    onClick={() => setFeelingId(id)}
                    className={`flex min-h-28 flex-col items-center justify-center gap-1 rounded-3xl border-4 p-3 text-center transition active:scale-95 ${
                      isPicked ? "border-ink" : "border-transparent"
                    }`}
                    style={{ backgroundColor: `${f.group.color}40` }}
                  >
                    <span aria-hidden className="text-5xl leading-none">
                      {f.emoji}
                    </span>
                    <span className="text-lg font-extrabold">{f.kidWord}</span>
                  </button>
                );
              })}
            </div>
          )}

          {step.id === "request" && (
            <div role="group" aria-label="Pick one request" className="mt-5 flex flex-col gap-3">
              {TOGETHER_REQUESTS.map((text, i) => {
                const isPicked = requestIndex === i;
                return (
                  <button
                    key={text}
                    type="button"
                    aria-pressed={isPicked}
                    onClick={() => setRequestIndex(i)}
                    className={`flex min-h-20 w-full items-center gap-3 rounded-3xl border-4 bg-surface p-4 text-left text-lg font-bold transition active:scale-95 ${
                      isPicked ? "border-ink bg-primary-soft" : "border-line"
                    }`}
                  >
                    <span aria-hidden className="text-3xl">
                      {isPicked ? "✅" : "💡"}
                    </span>
                    <span className="flex-1">{text}</span>
                  </button>
                );
              })}
            </div>
          )}

          <button
            type="button"
            disabled={!canNext}
            onClick={next}
            className="mt-6 flex min-h-16 w-full items-center justify-center gap-3 rounded-3xl bg-primary text-2xl font-extrabold text-primary-ink transition active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {isLast ? (
              <>
                Finish <span aria-hidden>🎉</span>
              </>
            ) : (
              <>
                Next <span aria-hidden>➡️</span>
              </>
            )}
          </button>
          {!canNext && <p className="mt-2 text-center text-base text-muted">Tap one choice to go on.</p>}
        </>
      )}

      <Celebration
        show={finished}
        title="You did it together!"
        message={TOGETHER_CELEBRATION}
        emoji="🤝"
        onClose={restart}
        nextHref="/kids"
        nextLabel="Kids corner"
      />
    </Page>
  );
}
