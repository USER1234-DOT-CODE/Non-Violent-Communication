"use client";

import { useCallback, useEffect, useState } from "react";
import { Celebration } from "@/components/celebrate";
import { Card, Page, PageHeader, Steps } from "@/components/ui";
import { feelingById } from "@/lib/nvc-data";
import { markComplete } from "@/lib/progress";
import { useSettings } from "@/lib/settings";
import { speak, stopSpeaking } from "@/lib/speech";
import { FACE_ROUNDS, FACES_CELEBRATION, FACES_QUESTION, FACES_SHOW_ME_LABEL, FACES_TRY_AGAIN } from "../data";
import { PipBubble } from "../kid-ui";

export default function FeelingsFaces() {
  const { settings } = useSettings();
  const [round, setRound] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [showedClue, setShowedClue] = useState(false);
  const [finished, setFinished] = useState(false);

  const current = FACE_ROUNDS[round];
  const pickedFeeling = picked ? feelingById(picked) : undefined;
  const isCorrect = !!picked && picked === current.likelyFeelingId;

  // Pip's words for this screen. Shown in the bubble and read aloud when autoRead is on.
  let prompt = FACES_QUESTION;
  if (finished) {
    prompt = FACES_CELEBRATION;
  } else if (showedClue) {
    prompt = `Here's a clue: this face fits the picture best. ${current.pipNeed}`;
  } else if (isCorrect) {
    prompt = `Yes, I think so too! ${current.pipNeed}`;
  } else if (pickedFeeling) {
    prompt = FACES_TRY_AGAIN;
  }

  // Read the main instruction when a screen opens, and feedback as it changes (only when autoRead is on).
  useEffect(() => {
    if (settings.autoRead) speak(prompt);
    return () => stopSpeaking();
  }, [prompt, settings.autoRead]);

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
      setShowedClue(false);
    }
  }

  const playAgain = useCallback(() => {
    setRound(0);
    setPicked(null);
    setShowedClue(false);
    setFinished(false);
  }, []);

  function showClue() {
    setPicked(current.likelyFeelingId);
    setShowedClue(true);
  }

  return (
    <Page>
      <PageHeader title="Feelings faces" emoji="😊" back="/kids" />
      <Steps current={finished ? FACE_ROUNDS.length - 1 : round} total={FACE_ROUNDS.length} />

      <Card className="text-center">
        <p aria-hidden className="text-6xl leading-tight">
          {current.scene}
        </p>
        <p className="mt-3 text-xl font-bold">{current.sentence}</p>
      </Card>

      <div className="mt-5">
        <PipBubble text={prompt} />
      </div>

      {!finished && (
        <>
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
                  onClick={() => {
                    setPicked(id);
                    setShowedClue(false);
                  }}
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

          {picked && !isCorrect && !showedClue && (
            <button
              type="button"
              onClick={showClue}
              className="mt-4 flex min-h-16 w-full items-center justify-center gap-3 rounded-3xl border-2 border-line bg-surface px-4 text-xl font-extrabold text-ink transition active:scale-95"
            >
              <span aria-hidden>💡</span> {FACES_SHOW_ME_LABEL}
            </button>
          )}

          <button
            type="button"
            disabled={!isCorrect && !showedClue}
            onClick={next}
            className="mt-6 flex min-h-16 w-full items-center justify-center gap-3 rounded-3xl bg-primary text-2xl font-extrabold text-primary-ink transition active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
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
        </>
      )}

      <Celebration
        show={finished}
        title="You did it!"
        message={FACES_CELEBRATION}
        emoji="🎉"
        onClose={playAgain}
        nextHref="/kids"
        nextLabel="Kids corner"
      />
    </Page>
  );
}
