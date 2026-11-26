"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { Celebration } from "@/components/celebrate";
import { Button, Card, Feedback, Page, PageHeader, Pill, ReadAloud } from "@/components/ui";
import { canSpeak, stopSpeaking } from "@/lib/speech";
import { pickByAge, useAgeMode, type AgeMode } from "@/lib/age-mode";
import { markComplete, useProgress } from "@/lib/progress";
import { LISTEN_SESSIONS, type ListenSession } from "../data";

/** Pause between spoken parts, in milliseconds. */
const PAUSE_MS = 2000;

const subscribeNever = () => () => {};
const serverNoSpeech = () => false;

export default function ListenPage() {
  const { ageMode } = useAgeMode();
  const { isDone } = useProgress();
  const [selectedId, setSelectedId] = useState(LISTEN_SESSIONS[0].id);
  const session = LISTEN_SESSIONS.find((s) => s.id === selectedId) ?? LISTEN_SESSIONS[0];

  return (
    <Page>
      <PageHeader
        emoji="🎧"
        back="/reflect"
        title={pickByAge(ageMode, { kid: "Listen", adult: "Listen" })}
        subtitle={pickByAge(ageMode, {
          kid: "Press play and listen. You can just sit back.",
          adult: "Guided audio sessions. Press play, or follow the text if you prefer.",
        })}
      />

      <div className="mb-5 grid gap-2 sm:grid-cols-2" role="group" aria-label="Choose a session">
        {LISTEN_SESSIONS.map((s) => {
          const on = s.id === session.id;
          return (
            <button
              key={s.id}
              type="button"
              aria-pressed={on}
              onClick={() => setSelectedId(s.id)}
              className={`flex ${ageMode === "kid" ? "min-h-12" : "min-h-11"} items-start gap-3 rounded-2xl border-2 p-4 text-left transition ${
                on ? "border-primary bg-primary-soft" : "border-line bg-surface hover:bg-surface-2"
              }`}
            >
              <span aria-hidden className="text-2xl leading-none">
                {s.emoji}
              </span>
              <span className="flex-1">
                <span className="flex flex-wrap items-center gap-2 font-bold">
                  {s.title}
                  {isDone(`reflect/listen/${s.id}`) && <Pill tone="good">{pickByAge(ageMode, { kid: "Done", adult: "Done" })}</Pill>}
                </span>
                <span className="mt-0.5 block text-sm text-muted">{s.subtitle}</span>
              </span>
            </button>
          );
        })}
      </div>

      {/* Keyed by session so switching sessions resets the player and stops any speech. */}
      <SessionPlayer key={session.id} session={session} ageMode={ageMode} />
    </Page>
  );
}

function SessionPlayer({ session, ageMode }: { session: ListenSession; ageMode: AgeMode }) {
  const { segments } = session;
  const lastIndex = segments.length - 1;
  // Browser-only check; the server snapshot is false so the page renders the same on both sides.
  const supported = useSyncExternalStore(subscribeNever, canSpeak, serverNoSpeech);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [finished, setFinished] = useState(false);
  const [runId, setRunId] = useState(0); // bumps on restart so speech starts again even at part 1
  const [manualDone, setManualDone] = useState(false);
  const [celebrating, setCelebrating] = useState(false);
  const closeCelebrate = useCallback(() => setCelebrating(false), []);
  const buttonTap = ageMode === "kid" ? "min-h-12!" : undefined;

  useEffect(() => () => stopSpeaking(), []);

  // Speak the current part while playing. The cleanup cancels speech and timers,
  // so pausing, skipping, or leaving the page never lets an old part keep going.
  useEffect(() => {
    if (!playing || !supported) return;
    const synth = window.speechSynthesis;
    let active = true;
    let timer: ReturnType<typeof setTimeout> | undefined;

    const utterance = new SpeechSynthesisUtterance(segments[index]);
    utterance.rate = 0.9;
    utterance.onend = () => {
      if (!active) return;
      if (index >= lastIndex) {
        setPlaying(false);
        setFinished(true);
        setCelebrating(true);
        markComplete(`reflect/listen/${session.id}`);
        return;
      }
      timer = setTimeout(() => {
        if (active) setIndex(index + 1);
      }, PAUSE_MS);
    };
    utterance.onerror = () => {
      if (active) setPlaying(false);
    };

    synth.cancel();
    synth.speak(utterance);

    return () => {
      active = false;
      if (timer) clearTimeout(timer);
      synth.cancel();
    };
  }, [playing, supported, index, runId, segments, lastIndex, session.id]);

  const togglePlay = () => {
    if (playing) {
      setPlaying(false);
      return;
    }
    if (finished) {
      setFinished(false);
      setIndex(0);
      setRunId((n) => n + 1);
    }
    setPlaying(true);
  };

  const restart = () => {
    setFinished(false);
    setIndex(0);
    setRunId((n) => n + 1);
    setPlaying(true);
  };

  const next = () => {
    if (index < lastIndex) {
      setFinished(false);
      setIndex(index + 1);
    }
  };

  const labels = {
    play: pickByAge(ageMode, { kid: "Play", adult: "Play" }),
    pause: pickByAge(ageMode, { kid: "Pause", adult: "Pause" }),
    next: pickByAge(ageMode, { kid: "Next part", adult: "Next" }),
    restart: pickByAge(ageMode, { kid: "Start again", adult: "Restart" }),
  };

  return (
    <div className="space-y-5">
      {supported ? (
        <Card>
          {ageMode === "kid" && (
            <div className="mb-3 flex items-center justify-between gap-2">
              <p className="font-semibold">Press Play to listen. Each part is read aloud.</p>
              <ReadAloud text="Press Play to listen. Each part is read aloud." label="Read this aloud" />
            </div>
          )}
          <p className="text-sm font-semibold text-muted" aria-live="polite">
            {pickByAge(ageMode, {
              kid: `Part ${index + 1} of ${segments.length}`,
              adult: `Part ${index + 1} of ${segments.length}`,
            })}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Button onClick={togglePlay} aria-label={playing ? labels.pause : labels.play} className={buttonTap}>
              {playing ? `⏸ ${labels.pause}` : `▶️ ${labels.play}`}
            </Button>
            <Button variant="secondary" onClick={next} disabled={index >= lastIndex} className={buttonTap}>
              ⏭ {labels.next}
            </Button>
            <Button variant="ghost" onClick={restart} className={buttonTap}>
              ↺ {labels.restart}
            </Button>
          </div>
          {finished && (
            <Feedback tone="good" title={pickByAge(ageMode, { kid: "All done. Nice job listening!", adult: "Session complete." })}>
              {pickByAge(ageMode, {
                kid: "You can start it again any time.",
                adult: "It is saved as finished on this device. You can replay it any time.",
              })}
            </Feedback>
          )}
        </Card>
      ) : (
        <Card>
          <p className="text-sm text-muted">
            {pickByAge(ageMode, {
              kid: "Audio isn't available in this browser. You can read along below.",
              adult: "Audio isn't supported in this browser. The full script is below to read along.",
            })}
          </p>
          <div className="mt-3">
            <Button
              variant="secondary"
              onClick={() => {
                setManualDone(true);
                setCelebrating(true);
                markComplete(`reflect/listen/${session.id}`);
              }}
              disabled={manualDone}
              className={buttonTap}
            >
              ✅ {manualDone ? pickByAge(ageMode, { kid: "Finished!", adult: "Marked as finished" }) : pickByAge(ageMode, { kid: "I finished reading", adult: "Mark as finished" })}
            </Button>
          </div>
        </Card>
      )}

      <ol className="space-y-3" aria-label="Transcript">
        {segments.map((text, i) => {
          const current = supported && i === index;
          return (
            <li
              key={i}
              aria-current={current ? "step" : undefined}
              className={`rounded-2xl border-2 p-4 leading-relaxed transition ${
                current ? "border-primary bg-primary-soft font-semibold" : "border-line bg-surface"
              }`}
            >
              <span className="mr-2 text-xs font-bold text-muted">{i + 1}.</span>
              {current && <span className="mr-2 text-sm font-bold text-primary">{pickByAge(ageMode, { kid: "Now:", adult: "Now playing:" })}</span>}
              {text}
            </li>
          );
        })}
      </ol>

      <Celebration
        show={celebrating}
        title={pickByAge(ageMode, { kid: "All done. Nice job listening!", adult: "Session complete" })}
        onClose={closeCelebrate}
      />
    </div>
  );
}
