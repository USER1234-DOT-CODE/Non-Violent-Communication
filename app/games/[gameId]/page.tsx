"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useCallback, useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { Button, Card, Feedback, Page, PageHeader, ReadAloud, Steps } from "@/components/ui";
import { pickByAge, useAgeMode } from "@/lib/age-mode";
import { useProgress } from "@/lib/progress";
import { getSortGame, type SortGame, type SortItem, type SortSide } from "../data";

/** How far (px) a card must be dragged before it counts as an answer. */
const SWIPE_PX = 80;

export default function SortingGamePage() {
  const params = useParams<{ gameId: string }>();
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

  // key resets the game if the age mode changes mid-game (the card list changes).
  return <Play key={game.id} game={game} />;
}

function Play({ game }: { game: SortGame }) {
  const { ageMode } = useAgeMode();
  const { markComplete } = useProgress();
  const kid = ageMode === "kid";
  const items = pickByAge<SortItem[]>(ageMode, { kid: game.items.kid, adult: game.items.adult });
  const total = items.length;

  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [picked, setPicked] = useState<SortSide | null>(null);
  const [finished, setFinished] = useState(false);
  const [dragX, setDragX] = useState(0);
  const drag = useRef<{ startX: number } | null>(null);

  const item = items[index];
  const answered = picked !== null;
  const correct = item !== undefined && picked === item.answer;
  const answerInfo = item && item.answer === game.left.value ? game.left : game.right;

  const choose = useCallback(
    (side: SortSide) => {
      if (!item || picked !== null || finished) return;
      setPicked(side);
      if (side === item.answer) setScore((s) => s + 1);
    },
    [item, picked, finished],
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
    if (index + 1 >= total) {
      markComplete(`games/${game.id}`, score);
      setFinished(true);
      return;
    }
    setIndex((i) => i + 1);
    setPicked(null);
  }

  function playAgain() {
    setIndex(0);
    setScore(0);
    setPicked(null);
    setFinished(false);
    setDragX(0);
  }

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
    const perfect = score === total;
    return (
      <Page>
        <PageHeader title={game.title} emoji={game.emoji} back="/games" />
        <Card className="text-center">
          <p className="text-5xl" aria-hidden>
            {perfect ? "🌟" : "🌱"}
          </p>
          <h2 className="mt-2 text-xl font-extrabold">All done!</h2>
          <p className="mt-2 text-lg" role="status">
            You sorted {score} of {total} correctly.
          </p>
          <p className="mt-3 text-muted">
            {pickByAge(ageMode, {
              kid: perfect ? "Every single one! You're a great noticer." : "Good thinking. Sorting these gets easier every time you try.",
              adult: perfect
                ? "Every one. Your eye for the difference is sharp."
                : "Telling these apart takes practice, and every card you worked through counts. There's no test here, so play again whenever you like.",
            })}
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Button onClick={playAgain}>Play again</Button>
            <Link
              href="/games"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-line bg-surface px-4 py-2 font-bold text-ink hover:bg-surface-2"
            >
              All games
            </Link>
          </div>
        </Card>
      </Page>
    );
  }

  if (!item) return null;

  return (
    <Page>
      <PageHeader title={game.title} emoji={game.emoji} back="/games" />

      <p className="mb-2 text-sm text-muted">
        Card {index + 1} of {total} · Correct so far: {score}
      </p>
      <Steps current={index} total={total} />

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
        <p className="mt-4 text-sm text-muted">
          {kid ? "Swipe the card, or tap a button below." : "Tap a button, press an arrow key, or swipe the card."}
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
          <Feedback
            tone={correct ? "good" : "primary"}
            title={correct ? (kid ? "Yes, that's it!" : "Nice sort.") : `Not quite. It belongs under ${kid ? answerInfo.kidLabel : answerInfo.label}.`}
          >
            <p>{item.explanation}</p>
            {item.rewrite && (
              <p className="mt-2">
                <span className="font-bold">{kid ? "Try saying it this way:" : "Connecting version:"}</span> “{item.rewrite}”
              </p>
            )}
          </Feedback>
          <Button onClick={next} className="mt-4 w-full">
            {index + 1 < total ? "Next" : "See my score"} →
          </Button>
        </>
      )}
    </Page>
  );
}
