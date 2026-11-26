"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { Card, LinkCard, Page, Pill, ReadAloud, SectionTitle } from "@/components/ui";
import { useAgeMode } from "@/lib/age-mode";
import { dateKey, useHabits } from "@/lib/habits";
import { nextStep } from "@/lib/path";
import { useProfile } from "@/lib/profile";
import { useProgress } from "@/lib/progress";
import { COMPONENTS } from "@/lib/nvc-data";
import { useSettings } from "@/lib/settings";
import { canSpeak, speak } from "@/lib/speech";
import { APP_NAME, APP_TAGLINE, SECTIONS, type Section } from "@/lib/site";

const GROUP_LABELS: Record<Section["group"], string> = {
  learn: "Learn",
  practice: "Practice",
  help: "Help & reference",
  more: "More",
};

/** The one primary action on the screen. Big target for kids (56px). */
const primaryCta =
  "inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-2xl bg-primary px-6 text-lg font-extrabold text-primary-ink shadow-sm transition hover:opacity-90 sm:w-auto";

type PlanItem = { key: string; href: string; title: string; detail: string; minutes: number; emoji: string; done: boolean };

export default function Today() {
  const { ageMode } = useAgeMode();
  const isKid = ageMode === "kid";
  const { profile } = useProfile();
  const { settings } = useSettings();
  const { progress, isDone } = useProgress();
  const { week, daysThisWeek, practicedToday } = useHabits();

  const today = dateKey();
  /** True when an activity was finished today (by its completion time). */
  const doneToday = (id: string) => {
    const entry = progress[id];
    return Boolean(entry) && dateKey(new Date(entry.completedAt)) === today;
  };

  const next = nextStep(ageMode, isDone);
  const name = profile.name.trim();
  const sections = SECTIONS.filter((s) => !isKid || s.kidSafe);
  const groups = (Object.keys(GROUP_LABELS) as Section["group"][]).filter((g) => sections.some((s) => s.group === g));

  // Kid-facing copy: the continue card's title and minutes.
  const stepTitle = next ? (isKid ? next.step.kidTitle ?? next.step.title : next.step.title) : "";
  const unitTitle = next ? (isKid ? next.unit.kidTitle : next.unit.title) : "";
  const greeting = name ? (isKid ? `Hi, ${name}!` : `Welcome back, ${name}`) : isKid ? "Hi there!" : "Welcome back";
  const continueSpoken = next
    ? `Next up: ${stepTitle}, about ${next.step.minutes} minutes.`
    : "You have been through every step on the path. Nice work.";
  const introSpoken = isKid && profile.onboarded ? `${greeting} ${continueSpoken}` : "";

  // Kid screens read the main instruction aloud once, when the setting is on.
  const spoke = useRef(false);
  useEffect(() => {
    if (spoke.current || !introSpoken || !settings.autoRead || !canSpeak()) return;
    spoke.current = true;
    speak(introSpoken);
  }, [introSpoken, settings.autoRead]);

  // Today's plan: the next path step first, then optional extras while they fit in profile.minutes.
  const plan: PlanItem[] = [];
  let budget = profile.minutes;
  if (next) {
    plan.push({
      key: next.step.activityId,
      href: next.step.href,
      title: stepTitle,
      detail: unitTitle,
      minutes: next.step.minutes,
      emoji: next.step.emoji,
      done: false,
    });
    budget -= next.step.minutes;
  }
  const extras: PlanItem[] = [
    {
      key: "checkin",
      href: "/checkin",
      title: isKid ? "How do I feel today?" : "Check in with yourself",
      detail: "A quick feelings check",
      minutes: 1,
      emoji: "🌡️",
      done: doneToday("checkin/daily"),
    },
    {
      key: "review",
      href: "/review",
      title: isKid ? "Remember game" : "Quick review",
      detail: "2-minute recall",
      minutes: 2,
      emoji: "🔁",
      done: false,
    },
  ];
  for (const item of extras) {
    // Don't list the same activity twice when the next path step already is it.
    const sameAsNext = next && next.step.href === item.href;
    if (!sameAsNext && item.minutes <= budget) {
      plan.push(item);
      budget -= item.minutes;
    }
  }
  const planMinutes = profile.minutes - budget;

  const goalMet = daysThisWeek >= profile.daysPerWeek;

  return (
    <Page>
      {!profile.onboarded ? (
        <section className="rounded-3xl bg-primary-soft p-6">
          <p className="text-sm font-bold uppercase tracking-wide text-primary">Welcome to {APP_NAME}</p>
          <h1 className="mt-1 text-2xl font-extrabold sm:text-3xl">{isKid ? "Let's learn kind and honest words!" : APP_TAGLINE}</h1>
          <p className="mt-2 text-muted">
            {isKid
              ? "Four steps help you tell people how you feel, and listen to them too."
              : "A practical way of talking and listening built on four parts. No book required."}
          </p>
          <div className="mt-5 flex flex-col gap-3">
            <Link href="/welcome" className={primaryCta}>
              Start (1 minute)
            </Link>
            <a href="#explore" className="self-center text-sm font-bold text-primary underline-offset-4 hover:underline">
              Just look around
            </a>
          </div>
        </section>
      ) : (
        <header className="mb-5">
          <p className="text-sm font-bold uppercase tracking-wide text-primary">{APP_NAME}</p>
          <h1 className="mt-1 text-2xl font-extrabold sm:text-3xl">{greeting}</h1>
        </header>
      )}

      {profile.onboarded && (
        <>
          {/* Continue: the one big primary action. */}
          <section aria-labelledby="continue-title" className="mt-6">
            <h2 id="continue-title" className="mb-2 text-sm font-bold uppercase tracking-wide text-muted">
              {isKid ? "Keep going" : "Continue"}
            </h2>
            {next ? (
              <div className="flex items-start gap-2">
                <Link
                  href={next.step.href}
                  className="group flex-1 rounded-3xl bg-primary p-5 text-primary-ink shadow transition hover:opacity-95"
                >
                  <p className="text-sm font-bold">
                    <span aria-hidden>{next.unit.emoji} </span>
                    {unitTitle}
                  </p>
                  <p className={`mt-1 font-extrabold ${isKid ? "text-3xl" : "text-2xl"}`}>
                    <span aria-hidden>{next.step.emoji} </span>
                    {stepTitle}
                  </p>
                  <p className="mt-2 text-sm font-bold">About {next.step.minutes} min. Start →</p>
                </Link>
                {isKid && <ReadAloud text={continueSpoken} label="Read the next step aloud" />}
              </div>
            ) : (
              <Card>
                <p className="font-bold">You have been through every step on the path. Nice work.</p>
                <p className="mt-1 text-sm text-muted">Keep it fresh with a short review or a check-in.</p>
                <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                  <Link href="/review" className={primaryCta}>
                    2-minute review
                  </Link>
                  <Link
                    href="/checkin"
                    className="inline-flex min-h-14 w-full items-center justify-center rounded-2xl border border-line bg-surface px-6 text-lg font-bold text-ink hover:bg-surface-2 sm:w-auto"
                  >
                    Check in
                  </Link>
                </div>
              </Card>
            )}
          </section>

          {/* Today's plan, sized to the minutes the learner chose. */}
          <section aria-labelledby="plan-title" className="mt-6">
            <Card>
              <div className="flex items-baseline justify-between gap-2">
                <h2 id="plan-title" className="font-extrabold">
                  Today&apos;s plan
                </h2>
                <p className="text-sm text-muted">About {planMinutes} min</p>
              </div>
              <ul className="mt-3 space-y-2">
                {plan.map((item) => (
                  <li key={item.key}>
                    <Link
                      href={item.href}
                      className="flex min-h-14 items-center gap-3 rounded-xl border border-line p-3 transition hover:border-primary"
                    >
                      <span aria-hidden className="text-2xl leading-none">
                        {item.emoji}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-bold">{item.title}</span>
                        <span className="block text-sm text-muted">
                          {item.detail} · {item.minutes} min
                        </span>
                      </span>
                      {item.done && <Pill tone="good">✓ Done today</Pill>}
                    </Link>
                  </li>
                ))}
              </ul>
              {practicedToday && <p className="mt-3 text-sm font-bold text-good">✓ You practiced today. That counts.</p>}
            </Card>
          </section>

          {/* Weekly rhythm: forgiving, and optional in settings. */}
          {settings.showRhythm && (
            <section aria-labelledby="rhythm-title" className="mt-6">
              <Card>
                <div className="flex items-baseline justify-between gap-2">
                  <h2 id="rhythm-title" className="font-extrabold">
                    This week
                  </h2>
                  <p className="text-sm text-muted">
                    {daysThisWeek} of {profile.daysPerWeek} days this week
                  </p>
                </div>
                <ol className="mt-4 grid grid-cols-7 gap-1 text-center">
                  {week.map((d) => (
                    <li key={d.key} className="flex flex-col items-center gap-1">
                      <span
                        aria-hidden
                        className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold ${
                          d.done ? "bg-primary text-primary-ink" : d.isToday ? "border-2 border-primary" : "bg-surface-2 text-muted"
                        }`}
                      >
                        {d.done ? "✓" : ""}
                      </span>
                      <span className={`text-xs ${d.isToday ? "font-bold text-ink" : "text-muted"}`}>{d.label}</span>
                      <span className="sr-only">{d.done ? "practiced" : d.isFuture ? "still to come" : "rest day"}</span>
                    </li>
                  ))}
                </ol>
                <p className="mt-3 text-sm text-muted">
                  {goalMet ? "Your week's rhythm is done. Anything more is a bonus." : "Rest days are normal. Practice on the days you can."}
                </p>
              </Card>
            </section>
          )}
        </>
      )}

      {/* The four parts, compact. */}
      <section aria-labelledby="parts-title" className="mt-6">
        <h2 id="parts-title" className="mb-2 text-sm font-bold uppercase tracking-wide text-muted">
          The four parts
        </h2>
        <ol className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {COMPONENTS.map((c, i) => (
            <li key={c.id} className="flex items-center gap-2 rounded-xl border border-line bg-surface p-2.5 text-sm">
              <span aria-hidden className="text-lg">
                {c.emoji}
              </span>
              <span className="font-bold">
                {i + 1}. {isKid ? c.kidLabel : c.label}
              </span>
            </li>
          ))}
        </ol>
      </section>

      <section id="explore" className="scroll-mt-6">
        <SectionTitle>Explore everything</SectionTitle>
        {groups.map((g) => (
          <div key={g} className="mb-2">
            <h3 className="mb-2 mt-4 text-sm font-bold text-muted">{GROUP_LABELS[g]}</h3>
            <div className="grid gap-3 sm:grid-cols-2">
              {sections
                .filter((s) => s.group === g)
                .map((s) => (
                  <LinkCard key={s.href} href={s.href} title={isKid ? s.kidTitle : s.title} description={s.description} emoji={s.emoji} />
                ))}
            </div>
          </div>
        ))}
      </section>

      <p className="mt-10 text-center text-xs text-muted">
        Prototype. Not therapy or crisis support. If you are in danger, contact local emergency services.
      </p>
    </Page>
  );
}
