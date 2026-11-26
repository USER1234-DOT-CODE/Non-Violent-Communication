"use client";

import Link from "next/link";
import { useCallback, useEffect, useState, type ReactNode } from "react";
import { Celebration } from "@/components/celebrate";
import { Card, Feedback, Page, ReadAloud, Steps } from "@/components/ui";
import { pickByAge, useAgeMode } from "@/lib/age-mode";
import { GOALS, useProfile, type Goal } from "@/lib/profile";
import { markComplete } from "@/lib/progress";
import { useSettings } from "@/lib/settings";
import { canSpeak, speak } from "@/lib/speech";
import {
  AGE_CHOICES,
  COPY,
  DAY_OPTIONS,
  FIRST_TASTE_ADULT,
  FIRST_TASTE_KID,
  TIME_OPTIONS,
  type AgeChoice,
} from "./data";

/**
 * /welcome: a short setup, before any sign-up. Everything is stored on this device.
 * One question per screen, every step skippable, under a minute for most people.
 */

type StepId = "who" | "goals" | "minutes" | "days" | "nickname" | "taste";

const BTN = "inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-5 py-2 text-lg font-bold transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50";
const BTN_PRIMARY = `${BTN} bg-primary text-primary-ink`;
const BTN_GHOST = `${BTN} text-primary hover:bg-primary-soft`;
const BTN_SKIP = "min-h-12 px-3 font-semibold text-muted underline underline-offset-4 hover:text-ink";
const BTN_SECONDARY = `${BTN} border border-line bg-surface text-ink hover:bg-surface-2`;

export default function WelcomePage() {
  const { ageMode: mode, setAgeMode } = useAgeMode();
  const { profile, updateProfile } = useProfile();
  const { settings } = useSettings();

  const [index, setIndex] = useState(0);
  const [who, setWho] = useState<AgeChoice | null>(null);
  const [goals, setGoals] = useState<Goal[]>([]);
  const [minutes, setMinutes] = useState<3 | 5 | 10>(5);
  const [days, setDays] = useState<3 | 5 | 7>(3);
  const [nickname, setNickname] = useState("");
  const [picks, setPicks] = useState<Record<string, "camera" | "story">>({});
  const [finished, setFinished] = useState(false);
  const [celebrate, setCelebrate] = useState(false);
  const closeCelebration = useCallback(() => setCelebrate(false), []);

  const isKid = mode === "kid";
  // Kids get sensible defaults for time and days, and skip the nickname.
  const steps: StepId[] = isKid ? ["who", "goals", "taste"] : ["who", "goals", "minutes", "days", "nickname", "taste"];
  const current = Math.min(index, steps.length - 1);
  const step = steps[current];
  const copy = isKid ? COPY.kid : COPY.adult;
  const head = copy[step];
  const items = isKid ? FIRST_TASTE_KID : FIRST_TASTE_ADULT;

  // Kid mode: read each question aloud when the screen opens (if the reader setting is on).
  const spoken = `${head.title}. ${head.subtitle}`;
  useEffect(() => {
    if (!isKid || !settings.autoRead || !canSpeak()) return;
    speak(spoken);
  }, [spoken, isKid, settings.autoRead]);

  const next = () => setIndex((i) => Math.min(i + 1, steps.length - 1));
  const back = () => setIndex((i) => Math.max(0, i - 1));

  const chooseWho = (c: AgeChoice) => {
    setWho(c);
    setAgeMode(c === "together" ? "kid" : c); // "a grown-up and kid together" sets kid mode
    next();
  };

  const toggleGoal = (g: Goal) => setGoals((prev) => (prev.includes(g) ? prev.filter((x) => x !== g) : [...prev, g]));

  const pickTaste = (id: string, v: "camera" | "story") => setPicks((p) => (p[id] ? p : { ...p, [id]: v }));
  const answered = items.filter((it) => picks[it.id]).length;
  const score = items.filter((it) => picks[it.id] === it.answer).length;

  const skipSetup = () => updateProfile({ onboarded: true });
  const skipRest = () => updateProfile({ onboarded: true, name: nickname.trim() || profile.name, goals, minutes, daysPerWeek: days });

  const finishTaste = () => {
    markComplete("welcome/first-taste", score);
    updateProfile({ onboarded: true, name: nickname.trim() || profile.name, goals, minutes, daysPerWeek: days });
    setFinished(true);
    setCelebrate(true);
  };

  return (
    <Page>
      <Celebration
        show={celebrate}
        onClose={closeCelebration}
        nextHref="/path"
        nextLabel="See my path"
        message={copy.finishCelebration}
      />

      {finished ? (
        <section>
          <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">You’re set up</h1>
          <p className="mt-1 text-muted">
            {pickByAge(mode, { kid: "Your path is ready. One small step at a time.", adult: "Your path is ready. Start with one short step." })}
          </p>
          <div className="mt-6 flex flex-col gap-2 sm:flex-row">
            <Link href="/path" className={BTN_PRIMARY}>
              See my path
            </Link>
            <Link href="/" className={BTN_SECONDARY}>
              Go to home
            </Link>
          </div>
        </section>
      ) : (
        <>
          <header className="mb-4 flex items-center justify-between gap-3">
            {current > 0 ? (
              <button type="button" onClick={back} className={BTN_GHOST}>
                ← Back
              </button>
            ) : (
              <span />
            )}
            <Link
              href="/"
              onClick={skipSetup}
              className="inline-flex min-h-11 items-center rounded-lg px-2 text-sm font-semibold text-muted underline-offset-4 hover:text-ink hover:underline"
            >
              Skip setup
            </Link>
          </header>

          <Steps current={current} total={steps.length} />

          <div className="mb-6 flex items-start gap-3">
            <div className="flex-1">
              <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">{head.title}</h1>
              <p className="mt-1 text-muted">{head.subtitle}</p>
            </div>
            {isKid && <ReadAloud text={spoken} label="Read the question aloud" />}
          </div>

          {step === "who" && (
            <div className="grid gap-3">
              {AGE_CHOICES.map((c) => (
                <Choice key={c.id} pressed={who === c.id} onClick={() => chooseWho(c.id)}>
                  <span aria-hidden className="text-3xl">
                    {c.emoji}
                  </span>
                  <span className="flex-1">
                    <span className="block font-bold">{c.label}</span>
                    <span className="block text-sm text-muted">{c.hint}</span>
                  </span>
                </Choice>
              ))}
              <SkipButton onClick={next} />
            </div>
          )}

          {step === "goals" && (
            <div>
              <div className="grid gap-3 sm:grid-cols-2">
                {GOALS.map((g) => (
                  <Choice key={g.id} pressed={goals.includes(g.id)} onClick={() => toggleGoal(g.id)}>
                    {isKid && (
                      <span aria-hidden className="text-3xl">
                        {g.emoji}
                      </span>
                    )}
                    <span className="flex-1 font-bold">{pickByAge(mode, { kid: g.kidLabel, adult: g.label })}</span>
                  </Choice>
                ))}
              </div>
              <div className="mt-6 flex items-center justify-between gap-3">
                <SkipButton onClick={next} />
                <button type="button" onClick={next} className={BTN_PRIMARY}>
                  {goals.length ? "Next" : "Skip for now"}
                </button>
              </div>
            </div>
          )}

          {step === "minutes" && (
            <div>
              <div className="grid gap-3 sm:grid-cols-3">
                {TIME_OPTIONS.map((t) => (
                  <Choice
                    key={t.minutes}
                    pressed={minutes === t.minutes}
                    onClick={() => {
                      setMinutes(t.minutes);
                      next();
                    }}
                  >
                    <span className="flex-1 font-bold">{t.label}</span>
                  </Choice>
                ))}
              </div>
              <div className="mt-4">
                <SkipButton onClick={next} />
              </div>
            </div>
          )}

          {step === "days" && (
            <div>
              <div className="grid gap-3 sm:grid-cols-3">
                {DAY_OPTIONS.map((d) => (
                  <Choice
                    key={d.days}
                    pressed={days === d.days}
                    onClick={() => {
                      setDays(d.days);
                      next();
                    }}
                  >
                    <span className="flex-1 font-bold">{d.label}</span>
                  </Choice>
                ))}
              </div>
              <div className="mt-4">
                <SkipButton onClick={next} />
              </div>
            </div>
          )}

          {step === "nickname" && (
            <div>
              <label htmlFor="nickname" className="block font-semibold">
                Nickname or first name
              </label>
              <input
                id="nickname"
                value={nickname}
                maxLength={20}
                autoComplete="off"
                onChange={(e) => setNickname(e.target.value)}
                className="mt-2 min-h-12 w-full rounded-2xl border border-line bg-surface px-4 text-lg shadow-sm focus:border-primary focus:outline-none"
              />
              <p className="mt-2 text-sm text-muted">It stays on this device. We never send it anywhere.</p>
              <div className="mt-6 flex items-center justify-between gap-3">
                <SkipButton onClick={next} />
                <button type="button" onClick={next} className={BTN_PRIMARY}>
                  {nickname.trim() ? "Next" : "Skip for now"}
                </button>
              </div>
            </div>
          )}

          {step === "taste" && (
            <div>
              <p className="mb-4 text-sm text-muted">
                Camera means only what a camera would catch. Story means what we think it means.
              </p>
              {items.map((item, n) => {
                const picked = picks[item.id];
                const correct = picked === item.answer;
                const kind = item.answer === "camera" ? "a camera sentence" : "a story";
                return (
                  <Card key={item.id} className="mb-3">
                    <div className="flex items-start gap-3">
                      <p className="flex-1 text-lg font-bold">{item.text}</p>
                      {isKid && <ReadAloud text={item.text} label="Read this sentence aloud" />}
                    </div>
                    <p className="mt-1 text-sm text-muted">Camera or story? ({n + 1} of {items.length})</p>
                    <div className="mt-3 grid grid-cols-2 gap-2">
                      <Choice pressed={picked === "camera"} disabled={Boolean(picked)} onClick={() => pickTaste(item.id, "camera")}>
                        <span aria-hidden>📷</span>
                        <span className="flex-1">Camera</span>
                      </Choice>
                      <Choice pressed={picked === "story"} disabled={Boolean(picked)} onClick={() => pickTaste(item.id, "story")}>
                        <span aria-hidden>📖</span>
                        <span className="flex-1">Story</span>
                      </Choice>
                    </div>
                    {picked && (
                      <Feedback tone={correct ? "good" : "primary"} title={`${correct ? "Yes" : "Not quite"}. That's ${kind}.`}>
                        <p>{item.explain}</p>
                        {item.cameraVersion && (
                          <p className="mt-2">
                            Camera version: <span className="font-semibold">{item.cameraVersion}</span>
                          </p>
                        )}
                      </Feedback>
                    )}
                  </Card>
                );
              })}
              <div className="mt-6 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-between">
                <Link href="/" onClick={skipRest} className={BTN_SKIP}>
                  Skip this part
                </Link>
                {answered === items.length ? (
                  <button type="button" onClick={finishTaste} className={BTN_PRIMARY}>
                    {pickByAge(mode, { kid: "Finish!", adult: "Finish" })}
                  </button>
                ) : (
                  <p className="text-sm text-muted" role="status">
                    {items.length - answered} to go. Tap one answer on each card.
                  </p>
                )}
              </div>
            </div>
          )}
        </>
      )}
    </Page>
  );
}

function Choice({
  pressed,
  onClick,
  disabled,
  children,
}: {
  pressed: boolean;
  onClick: () => void;
  disabled?: boolean;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      disabled={disabled}
      onClick={onClick}
      className={`flex min-h-12 w-full items-center gap-3 rounded-2xl border-2 p-4 text-left transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-default ${
        pressed ? "border-primary bg-primary-soft" : "border-line bg-surface hover:border-primary"
      }`}
    >
      {children}
      {pressed && (
        <span aria-hidden className="font-bold text-primary">
          ✓
        </span>
      )}
    </button>
  );
}

function SkipButton({ onClick }: { onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className={BTN_SKIP}>
      Skip this question
    </button>
  );
}
