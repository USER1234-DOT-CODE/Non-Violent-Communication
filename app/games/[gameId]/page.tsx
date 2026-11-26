"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useCallback, useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { Celebration } from "@/components/celebrate";
import { Button, Card, Feedback, Page, PageHeader, ReadAloud, Steps } from "@/components/ui";
import { pickByAge, useAgeMode } from "@/lib/age-mode";
import { useProgress } from "@/lib/progress";
import { useSettings } from "@/lib/settings";
import { canSpeak, speak, stopSpeaking } from "@/lib/speech";
import { getSortGame, type SortGame, type SortItem, type SortSide } from "../data";

/** How far (px) a card must be dragged before it counts as an answer. */
const SWIPE_PX = 80;

/** Kid buttons are at least 48px tall. */
const TAP = "min-h-12";

type Phase = "first" | "retry";

export default function SortingGamePage() {
  const params = useParams<{ gameId: string }>();
  const { ageMode } = useAgeMode();
  const game = getSortGame(params.gameId);

  if (!game) {
    return (
      <Page>
        <PageHeader title="Game not found" back="/games" />
        <Card>
          <p>
            That game isn&apos;t here.{" "}
            <Link href="/games" className="font-bold text-primary underline">
              Pick another game
            </Link>
            .
          </p>
        </Card>
      </Page>
    );
  }

  // key restarts the round if the game or age mode changes (the card list changes).
  return <Play key={`${game.id}-${ageMode}`} game={game} />;
}

/**
 * One round: every card once. Cards answered wrong come back once at the end
 * ("Let's look at these again"). A card fixed on that second look counts as learned.
 */
function Play({ game }: { game: SortGame }) {
  const { ageMode } = useAgeMode();
  const { markComplete } = useProgress();
  const { settings } = useSettings();
  const kid = ageMode === "kid";
  const allItems = pickByAge<SortItem[]>(ageMode, { kid: game.items.kid, adult: game.items.adult });
  const total = allItems.length;

  const [queue, setQueue] = useState<SortItem[]>(allItems);
  const [phase, setPhase] = useState<Phase>("first");
  const [pos, setPos] = useState(0);
  const [picked, setPicked] = useState<SortSide | null>(null);
  const [missed, setMissed] = useState<SortItem[]>([]);
  const [firstTry, setFirstTry] = useState(0);
  const [fixed, setFixed] = useState(0);
  const [finished, setFinished] = useState(false);
  const [celebrating, setCelebrating] = useState(false);
  const [dragX, setDragX] = useState(0);
  const drag = useRef<{ startX: number } | null>(null);

  const item = queue[pos];
  const retrying = phase === "retry";
  const answered = picked !== null;
  const correct = item !== undefined && picked === item.answer;
  const answerInfo = item && item.answer === game.left.value ? game.left : game.right;
  const itemText = item?.text;
  const autoRead = kid && settings.autoRead;

  // Kids with auto-read on hear each card when it appears.
  useEffect(() => {
    if (!autoRead || !itemText || finished) return undefined;
    if (canSpeak()) speak(itemText);
    return () => stopSpeaking();
  }, [autoRead, itemText, finished]);

  const choose = useCallback(
    (side: SortSide) => {
      if (!item || picked !== null || finished) return;
      setPicked(side);
      if (side === item.answer) {
        if (retrying) setFixed((n) => n + 1);
        else setFirstTry((n) => n + 1);
      } else if (!retrying) {
        setMissed((m) => [...m, item]);
      }
    },
    [item, picked, finished, retrying],
  );

  // Arrow keys: left arrow picks the left side, right arrow the right side.
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        choose(game.left.value);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        choose(game.right.value);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [choose, game.left.value, game.right.value]);

  function next() {
    if (pos + 1 < queue.length) {
      setPos((p) => p + 1);
      setPicked(null);
      return;
    }
    if (!retrying && missed.length > 0) {
      setQueue(missed);
      setPos(0);
      setPicked(null);
      setPhase("retry");
      return;
    }
    markComplete(`games/${game.id}`, firstTry + fixed);
    setFinished(true);
    setCelebrating(true);
  }

  function playAgain() {
    setQueue(allItems);
    setPhase("first");
    setPos(0);
    setPicked(null);
    setMissed([]);
    setFirstTry(0);
    setFixed(0);
    setFinished(false);
    setCelebrating(false);
    setDragX(0);
  }

  const closeCelebration = useCallback(() => setCelebrating(false), []);

  // Swipe: drag the card left to pick the left side, right to pick the right side.
  function onPointerDown(e: ReactPointerEvent<HTMLDivElement>) {
    if (answered) return;
    drag.current = { startX: e.clientX };
    e.currentTarget.setPointerCapture(e.pointerId);
  }

  function onPointerMove(e: ReactPointerEvent<HTMLDivElement>) {
    if (!drag.current) return;
    setDragX(e.clientX - drag.current.startX);
  }

  function onPointerUp(e: ReactPointerEvent<HTMLDivElement>) {
    if (!drag.current) return;
    const dx = e.clientX - drag.current.startX;
    drag.current = null;
    setDragX(0);
    if (dx <= -SWIPE_PX) choose(game.left.value);
    else if (dx >= SWIPE_PX) choose(game.right.value);
  }

  function onPointerCancel() {
    drag.current = null;
    setDragX(0);
  }

  if (finished) {
    const unlearned = total - firstTry - fixed;
    const sortedLine =
      fixed > 0 ? `You sorted ${firstTry} — and fixed ${fixed} on the second try.` : `You sorted ${firstTry} of ${total}.`;
    let closing: string;
    if (unlearned === 0 && fixed === 0) {
      closing = pickByAge(ageMode, {
        kid: "Every one! You're a great noticer.",
        adult: "Every one on the first pass. Your eye for the difference is sharp.",
      });
    } else if (unlearned === 0) {
      closing = pickByAge(ageMode, {
        kid: "Every card is sorted now. Fixing a mistake is how learning works.",
        adult: "Every card is sorted now. Going back to a miss is how it sticks.",
      });
    } else {
      closing = pickByAge(ageMode, {
        kid: "The rest can wait for another try. Every card you tried is practice.",
        adult: "The rest are there whenever you want another round. Every card you worked through counts.",
      });
    }

    return (
      <Page>
        <PageHeader title={game.title} emoji={game.emoji} back="/games" />
        <Celebration
          show={celebrating}
          title={pickByAge(ageMode, { kid: "Hooray!", adult: "All done" })}
          message={`${sortedLine} ${closing}`}
          emoji={unlearned === 0 ? "🌟" : "🌱"}
          onClose={closeCelebration}
          nextHref="/games"
          nextLabel={pickByAge(ageMode, { kid: "Pick another game", adult: "All games" })}
        />
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Button onClick={playAgain} className={kid ? TAP : ""}>
            Play again
          </Button>
          <Link
            href="/games"
            className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-line bg-surface px-4 py-2 font-bold text-ink hover:bg-surface-2 ${kid ? TAP : ""}`}
          >
            All games
          </Link>
        </div>
      </Page>
    );
  }

  if (!item) return null;

  const instructions = kid ? "Swipe the card, or tap a button below." : "Tap a button, press an arrow key, or swipe the card.";

  let feedbackTitle: string;
  if (correct) {
    feedbackTitle = retrying
      ? pickByAge(ageMode, { kid: "You fixed it!", adult: "Fixed on the second try." })
      : pickByAge(ageMode, { kid: "Yes, that's it!", adult: "Nice sort." });
  } else if (retrying) {
    feedbackTitle = kid
      ? `This one goes under ${answerInfo.kidLabel}. Keep practicing!`
      : `It belongs under ${answerInfo.label}. Still tricky, and that's normal.`;
  } else {
    feedbackTitle = kid
      ? `Let's try again. This one goes under ${answerInfo.kidLabel}.`
      : `Not quite. It belongs under ${answerInfo.label}.`;
  }
  const feedbackSpoken = [feedbackTitle, item.explanation, item.rewrite ? `${kid ? "Try saying it this way:" : "Connecting version:"} ${item.rewrite}` : ""]
    .filter(Boolean)
    .join(" ");

  const isLast = pos + 1 >= queue.length;
  const goesToRetry = isLast && !retrying && missed.length > 0;
  const nextLabel = goesToRetry ? "Let's look at these again" : isLast ? "Finish" : "Next";

  return (
    <Page>
      <PageHeader title={game.title} emoji={game.emoji} back="/games" />

      <p className="mb-2 text-sm text-muted">
        {retrying ? "Second look" : "Card"} {pos + 1} of {queue.length}
      </p>
      {retrying && (
        <p role="status" className="mb-3 rounded-xl bg-primary-soft p-3 font-bold text-primary-ink">
          {pickByAge(ageMode, {
            kid: "Let's look at these again. You've got this!",
            adult: "Let's look at these again. Each one you fix counts.",
          })}
        </p>
      )}
      <Steps current={pos} total={queue.length} />

      {kid && (
        <div className="mb-2 flex justify-end">
          <ReadAloud text={item.text} label="Read this card aloud" />
        </div>
      )}

      <div
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerCancel}
        style={{ transform: `translateX(${dragX}px) rotate(${dragX / 25}deg)` }}
        className={`touch-pan-y select-none rounded-3xl border-2 bg-surface p-8 text-center shadow-sm ${
          dragX === 0 ? "transition-transform" : ""
        } ${answered ? (correct ? "border-good" : "border-primary") : "border-line"}`}
      >
        {kid && (
          <p className="mb-3 text-4xl" aria-hidden>
            {game.emoji}
          </p>
        )}
        <p className="text-xl font-bold leading-snug sm:text-2xl">“{item.text}”</p>
        <p className="mt-4 flex items-center justify-center gap-2 text-sm text-muted">
          <span>{instructions}</span>
          {kid && <ReadAloud text={instructions} label="Read the instructions aloud" />}
        </p>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3">
        {[game.left, game.right].map((side) => (
          <Button
            key={side.value}
            variant="secondary"
            onClick={() => choose(side.value)}
            className={`min-h-24 flex-col px-3 py-4 text-base ${picked === side.value ? "ring-2 ring-primary" : ""}`}
          >
            <span className="text-2xl" aria-hidden>
              {side.emoji}
            </span>
            <span>{kid ? side.kidLabel : side.label}</span>
            {!kid && <span className="text-xs font-normal text-muted">{side.hint}</span>}
          </Button>
        ))}
      </div>

      {answered && (
        <>
          <Feedback tone={correct ? "good" : "primary"} title={feedbackTitle}>
            <p>{item.explanation}</p>
            {item.rewrite && (
              <p className="mt-2">
                <span className="font-bold">{kid ? "Try saying it this way:" : "Connecting version:"}</span> “{item.rewrite}”
              </p>
            )}
            {kid && (
              <div className="mt-2 flex justify-end">
                <ReadAloud text={feedbackSpoken} label="Read the answer aloud" />
              </div>
            )}
          </Feedback>
          <Button onClick={next} className={`mt-4 w-full ${kid ? TAP : ""}`}>
            {nextLabel} →
          </Button>
        </>
      )}
    </Page>
  );
}
