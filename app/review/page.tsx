"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Card, Feedback, Page, PageHeader, ReadAloud, Steps } from "@/components/ui";
import { Celebration } from "@/components/celebrate";
import { pickByAge, useAgeMode } from "@/lib/age-mode";
import { useProgress } from "@/lib/progress";
import { useReview } from "@/lib/review";
import { useSettings } from "@/lib/settings";
import { speak } from "@/lib/speech";
import { cardsForSet, questionFor, type CardSet, type ReviewCard } from "./data";

/** A session takes at most this many due cards, so it stays about two minutes. */
const MAX_CARDS = 8;
/** "Practice anyway" runs this many random cards and does not change the schedule. */
const PRACTICE_CARDS = 4;

type Item = { card: ReviewCard; options: string[] };
type Summary = { message: string };

function shuffle<T>(items: T[]): T[] {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Shuffle the answer buttons so the right answer is never always first. */
function present(card: ReviewCard): Item {
  return { card, options: shuffle(card.options) };
}

export default function ReviewPage() {
  const { ageMode } = useAgeMode();
  const kid = ageMode === "kid";
  const set: CardSet = kid ? "kid" : "adult";
  const { dueIds } = useReview();
  const { markComplete } = useProgress();

  const pool = cardsForSet(set);
  const dueSet = new Set(dueIds(pool.map((c) => c.id)));
  const dueCards = pool.filter((c) => dueSet.has(c.id));
  const planned = Math.min(dueCards.length, MAX_CARDS);

  const [run, setRun] = useState<{ id: number; cards: ReviewCard[]; graded: boolean } | null>(null);
  const [summary, setSummary] = useState<Summary | null>(null);

  const startDue = () => setRun({ id: Date.now(), cards: shuffle(dueCards).slice(0, MAX_CARDS), graded: true });
  const startPractice = () => setRun({ id: Date.now(), cards: shuffle(pool).slice(0, PRACTICE_CARDS), graded: false });

  const finish = useCallback(
    (result: { remembered: number; missed: number; graded: boolean; seen: number }) => {
      markComplete("review/session");
      setRun(null);
      setSummary({
        message: result.graded
          ? `${result.remembered} remembered, ${result.missed} coming back soon.`
          : `You practiced ${result.seen} cards. Practice doesn't change when cards come back.`,
      });
    },
    [markComplete],
  );

  const closeSummary = useCallback(() => setSummary(null), []);

  return (
    <Page>
      <PageHeader
        emoji="🔁"
        title={pickByAge(ageMode, { kid: "Quick review", adult: "Review" })}
        subtitle={pickByAge(ageMode, {
          kid: "Two minutes. Try first, then look.",
          adult: "Two minutes. Answer first, then read the feedback.",
        })}
      />

      {run ? (
        <Session key={run.id} cards={run.cards} graded={run.graded} onFinish={finish} />
      ) : planned > 0 ? (
        <Card>
          <p className="text-lg font-bold">
            {pickByAge(ageMode, {
              kid: `${planned} ${planned === 1 ? "card is" : "cards are"} ready for you.`,
              adult: `${planned} ${planned === 1 ? "card is" : "cards are"} due.`,
            })}
          </p>
          <button
            type="button"
            onClick={startDue}
            className={`mt-4 inline-flex min-h-[48px] w-full items-center justify-center rounded-xl bg-primary px-5 font-bold text-primary-ink hover:opacity-90 ${kid ? "text-lg" : ""}`}
          >
            Start ({planned} {planned === 1 ? "card" : "cards"})
          </button>
        </Card>
      ) : (
        <Card>
          <p className="text-lg font-bold">All caught up! Cards come back right before you&apos;d forget them.</p>
          <button
            type="button"
            onClick={startPractice}
            className={`mt-4 inline-flex min-h-[48px] w-full items-center justify-center rounded-xl border border-line bg-surface px-5 font-bold text-ink hover:bg-surface-2 ${kid ? "text-lg" : ""}`}
          >
            Practice anyway
          </button>
        </Card>
      )}

      <details className="mt-8 rounded-2xl border border-line bg-surface p-4 text-sm">
        <summary className="cursor-pointer font-bold">How this works</summary>
        <p className="mt-2 text-muted">
          {pickByAge(ageMode, {
            kid: "Cards come back after a little while. Remembering them helps them stick, and missing one just means it comes back sooner.",
            adult:
              "Each card returns after a gap that grows when you remember it and resets when you miss it. Trying to answer before you see the answer is what makes it stick.",
          })}
        </p>
      </details>

      <Celebration show={summary !== null} message={summary?.message} onClose={closeSummary} nextHref="/" />
    </Page>
  );
}

function Session({
  cards,
  graded,
  onFinish,
}: {
  cards: ReviewCard[];
  graded: boolean;
  onFinish: (r: { remembered: number; missed: number; graded: boolean; seen: number }) => void;
}) {
  const { ageMode } = useAgeMode();
  const kid = ageMode === "kid";
  const { settings } = useSettings();
  const { grade } = useReview();

  const [queue, setQueue] = useState<Item[]>(() => cards.map(present));
  const [index, setIndex] = useState(0);
  const [choice, setChoice] = useState<string | null>(null);
  const [remembered, setRemembered] = useState(0);
  const [missed, setMissed] = useState(0);
  const [firstMiss, setFirstMiss] = useState(false);
  // Cards already answered once this session. A missed card returns once and is not graded again.
  const attempted = useRef(new Set<string>());

  const item = queue[index];
  const card = item.card;
  const question = questionFor(card);
  const answered = choice !== null;
  const isLast = index + 1 >= queue.length;

  // Kid mode with auto-read on: read each new question aloud.
  useEffect(() => {
    if (kid && settings.autoRead) speak(`${question}. ${card.prompt}`);
  }, [card, question, kid, settings.autoRead]);

  function answer(option: string) {
    if (choice !== null) return;
    setChoice(option);
    const ok = option === card.answer;
    const first = !attempted.current.has(card.id);
    setFirstMiss(first && !ok);
    if (first) {
      attempted.current.add(card.id);
      if (graded) grade(card.id, ok);
      if (ok) {
        setRemembered((n) => n + 1);
      } else {
        setMissed((n) => n + 1);
        setQueue((q) => [...q, present(card)]);
      }
    }
  }

  function next() {
    if (isLast) {
      onFinish({ remembered, missed, graded, seen: attempted.current.size });
      return;
    }
    setIndex((i) => i + 1);
    setChoice(null);
  }

  const correct = choice === card.answer;
  const tap = kid ? "min-h-[48px] text-lg" : "min-h-11";

  return (
    <section aria-label="Review cards">
      <Steps current={index} total={queue.length} />
      <Card>
        <div className="flex items-start gap-3">
          <div className="flex-1">
            <p className="text-sm font-bold text-muted">{question}</p>
            <p className={`mt-2 font-extrabold ${kid ? "text-2xl" : "text-xl"}`}>&ldquo;{card.prompt}&rdquo;</p>
          </div>
          {kid && <ReadAloud text={`${question}. ${card.prompt}`} label="Read the question aloud" />}
        </div>

        <div className="mt-5 grid gap-3">
          {item.options.map((opt) => {
            const isAnswer = opt === card.answer;
            const isPick = opt === choice;
            let style = "border-line bg-surface hover:bg-surface-2";
            if (answered && isAnswer) style = "border-good bg-good-soft";
            else if (answered && isPick) style = "border-primary bg-primary-soft";
            return (
              <button
                key={opt}
                type="button"
                disabled={answered}
                onClick={() => answer(opt)}
                className={`flex w-full items-center justify-between gap-3 rounded-xl border-2 px-4 py-3 text-left font-bold transition disabled:cursor-default ${tap} ${style}`}
              >
                <span>{opt}</span>
                {answered && isAnswer && <span className="shrink-0 text-sm text-good">✓ Right answer</span>}
                {answered && isPick && !isAnswer && <span className="shrink-0 text-sm text-primary">Your pick</span>}
              </button>
            );
          })}
        </div>

        {answered && (
          <>
            <Feedback
              tone={correct ? "good" : "primary"}
              title={
                correct
                  ? pickByAge(ageMode, { kid: "Yes! You got it.", adult: "Yes, that's the one." })
                  : pickByAge(ageMode, { kid: "Good try. Here's the clue.", adult: "Not quite. Here's why." })
              }
            >
              <p>{card.explanation}</p>
              {firstMiss && (
                <p className="mt-2 text-muted">
                  {pickByAge(ageMode, {
                    kid: "We'll see this one again at the end.",
                    adult: "This one comes back at the end of this session.",
                  })}
                </p>
              )}
            </Feedback>
            <button
              type="button"
              onClick={next}
              className={`mt-4 inline-flex w-full items-center justify-center rounded-xl bg-primary px-5 font-bold text-primary-ink hover:opacity-90 min-h-[48px] ${kid ? "text-lg" : ""}`}
            >
              {isLast ? pickByAge(ageMode, { kid: "Finish", adult: "See summary" }) : pickByAge(ageMode, { kid: "Next card", adult: "Next" })}
            </button>
          </>
        )}
      </Card>
    </section>
  );
}
