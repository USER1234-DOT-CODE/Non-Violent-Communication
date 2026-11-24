"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { Card, Feedback, Page, PageHeader, ReadAloud, Steps } from "@/components/ui";
import { pickByAge, useAgeMode, type AgeMode } from "@/lib/age-mode";
import { useProgress } from "@/lib/progress";
import { FAUX_FEELINGS, FEELING_GROUPS, feelingById, type Feeling } from "@/lib/nvc-data";
import { getLesson, type Bilingual, type Lesson } from "../data";

/** The loop every lesson follows, one screen at a time. */
const STEP_NOTICE = 0;
const STEP_UNDERSTAND = 1;
const STEP_PRACTICE = 2;
const STEP_APPLY = 3;
const STEP_DONE = 4;
const STEP_TOTAL = 5;

const bigButton =
  "inline-flex min-h-14 w-full items-center justify-center rounded-2xl bg-primary px-5 py-4 text-lg font-bold text-primary-ink transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50";
const bigLink =
  "inline-flex min-h-14 w-full items-center justify-center rounded-2xl border border-line bg-surface px-5 py-4 text-lg font-bold text-ink transition hover:bg-surface-2";

export default function LessonPage() {
  const params = useParams();
  const raw = params?.lessonId;
  const lessonId = Array.isArray(raw) ? raw[0] : raw ?? "";
  const lesson = getLesson(lessonId);

  if (!lesson) {
    return (
      <Page>
        <PageHeader title="Lesson not found" emoji="🔎" back="/learn" />
        <Card>
          <p className="text-lg">We couldn&apos;t find that lesson. It may have moved.</p>
          <Link href="/learn" className={`${bigLink} mt-4`}>
            Go to Learn
          </Link>
        </Card>
      </Page>
    );
  }

  return <LessonPlayer key={lesson.id} lesson={lesson} />;
}

function LessonPlayer({ lesson }: { lesson: Lesson }) {
  const { ageMode } = useAgeMode();
  const { markComplete } = useProgress();
  const [step, setStep] = useState(STEP_NOTICE);
  const [cardIdx, setCardIdx] = useState(0);
  const [checkIdx, setCheckIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);

  const activityId = `learn/${lesson.id}`;
  const isDone = step === STEP_DONE;

  useEffect(() => {
    if (isDone) markComplete(activityId);
  }, [isDone, activityId, markComplete]);

  const t = (text: Bilingual) => pickByAge(ageMode, text);
  const title = lesson.title;

  return (
    <Page>
      <PageHeader emoji={lesson.emoji} title={title} subtitle={t(lesson.intro)} back="/learn" />
      <Steps current={step} total={STEP_TOTAL} />

      {step === STEP_NOTICE && <NoticeStep lesson={lesson} ageMode={ageMode} onNext={() => setStep(STEP_UNDERSTAND)} />}

      {step === STEP_UNDERSTAND && (
        <UnderstandStep
          lesson={lesson}
          ageMode={ageMode}
          cardIdx={cardIdx}
          onNext={() => {
            if (cardIdx + 1 < lesson.cards.length) {
              setCardIdx(cardIdx + 1);
            } else {
              setStep(STEP_PRACTICE);
            }
          }}
        />
      )}

      {step === STEP_PRACTICE && (
        <PracticeStep
          lesson={lesson}
          ageMode={ageMode}
          checkIdx={checkIdx}
          picked={picked}
          onPick={setPicked}
          onNext={() => {
            setPicked(null);
            if (checkIdx + 1 < lesson.checks.length) {
              setCheckIdx(checkIdx + 1);
            } else {
              setStep(STEP_APPLY);
            }
          }}
        />
      )}

      {step === STEP_APPLY && (
        <Card>
          <p className="text-sm font-bold text-muted">{pickByAge(ageMode, { kid: "Mission for today", adult: "Apply it today" })}</p>
          <div className="mt-1 flex items-start justify-between gap-3">
            <h2 className="text-xl font-extrabold">{t(lesson.mission.title)}</h2>
            <ReadAloud text={`${t(lesson.mission.title)}. ${t(lesson.mission.body)}`} />
          </div>
          <p className="mt-3 text-lg leading-relaxed">{t(lesson.mission.body)}</p>
          <button type="button" className={`${bigButton} mt-6`} onClick={() => setStep(STEP_DONE)}>
            {pickByAge(ageMode, { kid: "I'll try it!", adult: "Finish lesson" })}
          </button>
        </Card>
      )}

      {step === STEP_DONE && <DoneStep lesson={lesson} ageMode={ageMode} />}
    </Page>
  );
}

function NoticeStep({ lesson, ageMode, onNext }: { lesson: Lesson; ageMode: AgeMode; onNext: () => void }) {
  const sceneText = lesson.scene.lines.map((line) => `${line.speaker} says: ${line.text}`).join(" ");
  return (
    <>
      <Card>
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-sm font-bold text-muted">{pickByAge(ageMode, { kid: "Look and listen", adult: "Notice" })}</p>
            <h2 className="text-xl font-extrabold">{lesson.scene.title}</h2>
          </div>
          <ReadAloud text={sceneText} label="Read the scene aloud" />
        </div>
        <ul className="mt-4 space-y-4">
          {lesson.scene.lines.map((line, i) => (
            <li key={i} className="flex items-start gap-3">
              <span aria-hidden className="text-3xl leading-none">
                {line.emoji}
              </span>
              <div>
                <p className="text-xs font-bold text-muted">{line.speaker}</p>
                <p className="text-lg leading-snug">{line.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </Card>
      <p className="mt-4 text-muted">
        {pickByAge(ageMode, {
          kid: "Notice what's happening in the scene. Then we'll learn one idea at a time.",
          adult: "Notice what actually happened in the scene, and what got added to it.",
        })}
      </p>
      <button type="button" className={`${bigButton} mt-6`} onClick={onNext}>
        {pickByAge(ageMode, { kid: "Let's learn!", adult: "Continue" })}
      </button>
    </>
  );
}

function UnderstandStep({
  lesson,
  ageMode,
  cardIdx,
  onNext,
}: {
  lesson: Lesson;
  ageMode: AgeMode;
  cardIdx: number;
  onNext: () => void;
}) {
  const card = lesson.cards[cardIdx];
  const t = (text: Bilingual) => pickByAge(ageMode, text);
  const isLast = cardIdx === lesson.cards.length - 1;

  return (
    <>
      <Card>
        <p className="text-sm font-bold text-muted">
          Idea {cardIdx + 1} / {lesson.cards.length}
        </p>
        <div className="mt-1 flex items-start justify-between gap-3">
          <h2 className="text-xl font-extrabold">{t(card.title)}</h2>
          <ReadAloud text={`${t(card.title)}. ${t(card.body)}`} label="Read this card aloud" />
        </div>
        <p className="mt-3 text-lg leading-relaxed">{t(card.body)}</p>
        {card.showFauxFeelings && <FauxFeelingList ageMode={ageMode} />}
        {card.showFeelingGroups && <FeelingChips ageMode={ageMode} />}
      </Card>
      <button type="button" className={`${bigButton} mt-6`} onClick={onNext}>
        {isLast
          ? pickByAge(ageMode, { kid: "Now let's practice", adult: "Go to practice" })
          : pickByAge(ageMode, { kid: "Next", adult: "Next idea" })}
      </button>
    </>
  );
}

function PracticeStep({
  lesson,
  ageMode,
  checkIdx,
  picked,
  onPick,
  onNext,
}: {
  lesson: Lesson;
  ageMode: AgeMode;
  checkIdx: number;
  picked: number | null;
  onPick: (i: number) => void;
  onNext: () => void;
}) {
  const check = lesson.checks[checkIdx];
  const t = (text: Bilingual) => pickByAge(ageMode, text);
  const chosen = picked !== null ? check.choices[picked] : null;
  const isLast = checkIdx === lesson.checks.length - 1;

  return (
    <>
      <Card>
        <p className="text-sm font-bold text-muted">
          {pickByAge(ageMode, { kid: "Question", adult: "Check" })} {checkIdx + 1} / {lesson.checks.length}
        </p>
        <div className="mt-1 flex items-start justify-between gap-3">
          <h2 className="text-xl font-extrabold">{t(check.question)}</h2>
          <ReadAloud text={t(check.question)} label="Read the question aloud" />
        </div>

        <ul className="mt-4 grid gap-3">
          {check.choices.map((choice, i) => {
            const isPicked = picked === i;
            const stateClass = isPicked
              ? choice.correct
                ? "border-good bg-good-soft"
                : "border-warn bg-warn-soft"
              : "border-line bg-surface hover:bg-surface-2";
            return (
              <li key={i}>
                <button
                  type="button"
                  aria-pressed={isPicked}
                  disabled={Boolean(chosen?.correct)}
                  onClick={() => onPick(i)}
                  className={`min-h-14 w-full rounded-2xl border-2 px-4 py-4 text-left text-lg font-semibold transition disabled:cursor-default ${stateClass}`}
                >
                  {choice.text}
                </button>
              </li>
            );
          })}
        </ul>

        {chosen && (
          <Feedback
            tone={chosen.correct ? "good" : "warn"}
            title={
              chosen.correct
                ? pickByAge(ageMode, { kid: "Yes, that's it!", adult: "Correct" })
                : pickByAge(ageMode, { kid: "Not quite. Try another one.", adult: "Not quite. Try another choice." })
            }
          >
            <p>{t(chosen.why)}</p>
          </Feedback>
        )}
      </Card>

      {chosen?.correct && (
        <button type="button" className={`${bigButton} mt-6`} onClick={onNext}>
          {isLast ? pickByAge(ageMode, { kid: "Go on a mission", adult: "Go to apply" }) : pickByAge(ageMode, { kid: "Next question", adult: "Next check" })}
        </button>
      )}
    </>
  );
}

function DoneStep({ lesson, ageMode }: { lesson: Lesson; ageMode: AgeMode }) {
  return (
    <>
      <Card className="text-center">
        <div aria-hidden className="text-6xl">
          🎉
        </div>
        <h2 className="mt-2 text-2xl font-extrabold">{pickByAge(ageMode, { kid: "You did it!", adult: "Lesson complete" })}</h2>
        <p className="mt-2 text-lg text-muted">
          {pickByAge(ageMode, {
            kid: `You finished ${lesson.title}. Great noticing!`,
            adult: `You finished ${lesson.title}. Your progress is saved on this device.`,
          })}
        </p>
        <p role="status" className="mt-3 text-sm font-bold text-good">
          ✓ {pickByAge(ageMode, { kid: "Saved", adult: "Progress saved" })}
        </p>
      </Card>
      <div className="mt-6 grid gap-3">
        <Link href="/games" className={bigButton}>
          {pickByAge(ageMode, { kid: "Play a game", adult: "Play a game" })}
        </Link>
        <Link href="/learn" className={bigLink}>
          {pickByAge(ageMode, { kid: "Back to lessons", adult: "Back to Learn" })}
        </Link>
      </div>
    </>
  );
}

function FauxFeelingList({ ageMode }: { ageMode: AgeMode }) {
  return (
    <ul className="mt-5 space-y-3">
      {FAUX_FEELINGS.map((faux) => (
        <li key={faux.id} className="rounded-xl border border-line bg-surface-2 p-4">
          <p className="font-bold">“I feel {faux.phrase}”</p>
          <p className="mt-1 text-sm text-muted">{faux.whyFaux}</p>
          <p className="mt-2 text-sm">
            <span className="font-bold">{pickByAge(ageMode, { kid: "Feeling underneath: ", adult: "Often underneath: " })}</span>
            {faux.likelyFeelings
              .map((id) => {
                const found = feelingById(id);
                return found ? wordFor(found, ageMode) : id;
              })
              .join(", ")}
          </p>
        </li>
      ))}
    </ul>
  );
}

function FeelingChips({ ageMode }: { ageMode: AgeMode }) {
  return (
    <div className="mt-5 space-y-4">
      {FEELING_GROUPS.map((group) => (
        <div key={group.id}>
          <p className="text-sm font-bold text-muted">{pickByAge(ageMode, { kid: group.kidLabel, adult: group.label })}</p>
          <ul className="mt-2 flex flex-wrap gap-2">
            {group.feelings.map((feeling) => (
              <li
                key={feeling.id}
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-surface px-3 py-2 text-sm font-semibold"
              >
                <span aria-hidden className="h-3 w-3 rounded-full" style={{ backgroundColor: group.color }} />
                <span aria-hidden>{feeling.emoji}</span>
                <span>{wordFor(feeling, ageMode)}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

function wordFor(feeling: Feeling, ageMode: AgeMode) {
  return pickByAge(ageMode, { kid: feeling.kidWord, adult: feeling.word });
}
