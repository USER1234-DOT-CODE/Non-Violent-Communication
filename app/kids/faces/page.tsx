"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Card, Page, PageHeader, Steps } from "@/components/ui";
import { feelingById } from "@/lib/nvc-data";
import { markComplete } from "@/lib/progress";
import { speak, stopSpeaking } from "@/lib/speech";
import { FACE_ROUNDS, FACES_CELEBRATION, FACES_QUESTION } from "../data";
import { PipBubble } from "../kid-ui";

export default function FeelingsFaces() {
  const [round, setRound] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [finished, setFinished] = useState(false);

  const current = FACE_ROUNDS[round];
  const pickedFeeling = picked ? feelingById(picked) : undefined;

  // Pip's words for this screen. This is both shown and read aloud.
  let prompt = FACES_QUESTION;
  if (finished) {
    prompt = FACES_CELEBRATION;
  } else if (pickedFeeling) {
    prompt =
      pickedFeeling.id === current.likelyFeelingId
        ? `Yes, I think so too! ${current.pipNeed}`
        : `Hmm, could be! Lots of people might feel ${pickedFeeling.kidWord} too. ${current.pipNeed}`;
  }

  // Auto-read each new screen. Reading stops when the screen changes or the page closes.
  useEffect(() => {
    speak(prompt);
    return () => stopSpeaking();
  }, [prompt]);

  // Finishing the activity counts as complete.
  useEffect(() => {
    if (finished) markComplete("kids/faces");
  }, [finished]);

  function next() {
    if (round + 1 >= FACE_ROUNDS.length) {
      setFinished(true);
    } else {
      setRound(round + 1);
      setPicked(null);
    }
  }

  function playAgain() {
    setRound(0);
    setPicked(null);
    setFinished(false);
  }

  if (finished) {
    return (
      <Page>
        <PageHeader title="Feelings faces" emoji="😊" back="/kids" />
        <Steps current={FACE_ROUNDS.length - 1} total={FACE_ROUNDS.length} />

        <PipBubble text={prompt} />

        <Card className="mt-6 text-center">
          <p aria-hidden className="text-7xl">
            🎉🌟🥳
          </p>
          <h2 className="mt-3 text-2xl font-extrabold">You did it!</h2>

          <div className="mt-6 flex flex-col gap-3">
            <button
              type="button"
              onClick={playAgain}
              className="flex min-h-20 w-full items-center justify-center gap-3 rounded-3xl bg-primary px-4 text-2xl font-extrabold text-primary-ink transition active:scale-95"
            >
              <span aria-hidden>🔁</span> Play again
            </button>
            <Link
              href="/kids"
              className="flex min-h-20 w-full items-center justify-center gap-3 rounded-3xl border-2 border-line bg-surface px-4 text-2xl font-extrabold text-ink transition active:scale-95"
            >
              <span aria-hidden>🏠</span> Kids corner
            </Link>
          </div>
        </Card>
      </Page>
    );
  }

  return (
    <Page>
      <PageHeader title="Feelings faces" emoji="😊" back="/kids" />
      <Steps current={round} total={FACE_ROUNDS.length} />

      <Card className="text-center">
        <p aria-hidden className="text-6xl leading-tight">
          {current.scene}
        </p>
        <p className="mt-3 text-xl font-bold">{current.sentence}</p>
      </Card>

      <div className="mt-5">
        <PipBubble text={prompt} />
      </div>

      <div role="group" aria-label="Pick a face" className="mt-5 flex flex-col gap-3">
        {current.feelingIds.map((id) => {
          const feeling = feelingById(id);
          if (!feeling) return null;
          const isPicked = picked === id;
          return (
            <button
              key={id}
              type="button"
              aria-pressed={isPicked}
              onClick={() => setPicked(id)}
              className={`flex min-h-24 w-full items-center gap-4 rounded-3xl border-4 px-5 text-left text-2xl font-extrabold transition active:scale-95 ${
                isPicked ? "border-ink" : "border-transparent"
              }`}
              style={{ backgroundColor: `${feeling.group.color}40` }}
            >
              <span aria-hidden className="text-5xl">
                {feeling.emoji}
              </span>
              <span>{feeling.kidWord}</span>
            </button>
          );
        })}
      </div>

      <button
        type="button"
        disabled={!picked}
        onClick={next}
        className="mt-6 flex min-h-24 w-full items-center justify-center gap-3 rounded-3xl bg-primary text-2xl font-extrabold text-primary-ink transition active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
      >
        {round + 1 >= FACE_ROUNDS.length ? (
          <>
            Finish <span aria-hidden>🎉</span>
          </>
        ) : (
          <>
            Next <span aria-hidden>➡️</span>
          </>
        )}
      </button>
    </Page>
  );
}
