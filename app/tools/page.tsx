"use client";

import { useState } from "react";
import { SafetyPanel } from "@/components/coaching";
import { SAFETY_NOTICE } from "@/lib/ai/safety";
import { Button, Card, LinkCard, Page, PageHeader, ReadAloud, SectionTitle } from "@/components/ui";
import { pickByAge, useAgeMode } from "@/lib/age-mode";
import { useSettings } from "@/lib/settings";
import { canSpeak, speak } from "@/lib/speech";
import { ADULT_STATES, EMERGENCY_LINE, KID_STATES, NEXT_TOOLS, type HelpState } from "./data";
import { useAutoRead } from "./shared";

/**
 * Help now: pick how you feel, get one breath and one sentence to say, all on this screen.
 * Nothing is saved and no login is needed.
 */
export default function HelpNowPage() {
  const { ageMode } = useAgeMode();
  const { settings } = useSettings();
  const kid = ageMode === "kid";
  const states = kid ? KID_STATES : ADULT_STATES;

  const [picked, setPicked] = useState<string | null>(null);
  const [variant, setVariant] = useState(0);
  const [unsafe, setUnsafe] = useState(false);
  const current: HelpState | undefined = states.find((s) => s.id === picked);

  const mainInstruction = pickByAge(ageMode, {
    kid: "Tap how you feel right now.",
    adult: "Pick how you feel right now.",
  });
  useAutoRead(kid, mainInstruction);

  function choose(id: string) {
    const next = states.find((s) => s.id === id);
    setPicked(id);
    setVariant(0);
    if (kid && next && settings.autoRead && canSpeak()) speak(next.say[0]);
  }

  return (
    <Page>
      <PageHeader
        emoji="🧰"
        title="Help now"
        subtitle={pickByAge(ageMode, {
          kid: "Tap how you feel.",
          adult: "Nothing here is saved, and you don't need an account.",
        })}
      />
      <p className="-mt-3 mb-6 text-sm text-muted">{EMERGENCY_LINE}</p>

      <section aria-labelledby="pick-heading">
        <div className="mb-3 flex items-start justify-between gap-2">
          <h2 id="pick-heading" className="text-lg font-extrabold">
            {mainInstruction}
          </h2>
          {kid && <ReadAloud text={mainInstruction} />}
        </div>

        <div className={kid ? "grid grid-cols-2 gap-4" : "grid gap-3 sm:grid-cols-2"}>
          {states.map((s) => {
            const active = s.id === picked;
            return (
              <div key={s.id} className="relative">
                <button
                  type="button"
                  aria-pressed={active}
                  onClick={() => choose(s.id)}
                  className={
                    kid
                      ? `flex min-h-32 w-full flex-col items-center justify-center gap-2 rounded-3xl border-2 p-4 text-center transition ${
                          active ? "border-primary bg-primary-soft" : "border-line bg-surface hover:border-primary"
                        }`
                      : `flex min-h-14 w-full items-center rounded-2xl border-2 px-5 py-3 text-left text-lg font-bold transition ${
                          active ? "border-primary bg-primary-soft text-primary" : "border-line bg-surface hover:border-primary"
                        }`
                  }
                >
                  {kid && (
                    <span aria-hidden className="text-5xl leading-none">
                      {s.emoji}
                    </span>
                  )}
                  <span className={kid ? "text-xl font-extrabold" : ""}>{s.label}</span>
                </button>
                {kid && (
                  <div className="absolute right-2 top-2">
                    <ReadAloud text={s.label} />
                  </div>
                )}
              </div>
            );
          })}
        </div>
        <button
          type="button"
          aria-expanded={unsafe}
          onClick={() => setUnsafe((u) => !u)}
          className="mt-3 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl border-2 border-warn bg-warn-soft px-4 font-extrabold"
        >
          <span aria-hidden>🛟</span> {pickByAge(ageMode, { kid: "I don't feel safe", adult: "I don't feel safe right now" })}
        </button>
        {unsafe && (
          <div className="mt-3">
            <SafetyPanel safety={SAFETY_NOTICE} />
          </div>
        )}
      </section>

      {current && (
        <section aria-live="polite" aria-label={`Help for: ${current.label}`} className="mt-6 grid gap-4">
          {current.grownUp && kid && (
            <div className="rounded-2xl border-l-4 border-warn bg-warn-soft p-5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-xl font-extrabold">{current.grownUp.title}</p>
                  <p className="mt-1">{current.grownUp.text}</p>
                </div>
                <ReadAloud text={`${current.grownUp.title}. ${current.grownUp.text}`} />
              </div>
            </div>
          )}

          <Card>
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-sm font-bold text-muted">{pickByAge(ageMode, { kid: "Breathe", adult: "One breath" })}</p>
                <p className="mt-1 text-lg">{current.breath}</p>
              </div>
              {kid && <ReadAloud text={current.breath} />}
            </div>
          </Card>

          <Card className="border-primary">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="text-sm font-bold text-muted">{pickByAge(ageMode, { kid: "Say this now", adult: "Say this right now" })}</p>
                <p className="mt-2 text-2xl font-extrabold leading-snug tracking-tight" role="status">
                  “{current.say[variant]}”
                </p>
              </div>
              <ReadAloud text={current.say[variant]} />
            </div>
            <Button variant="secondary" className="mt-4" onClick={() => setVariant((v) => (v + 1) % current.say.length)}>
              {pickByAge(ageMode, { kid: "Different words", adult: "Other words" })}
            </Button>
          </Card>

          <div>
            <p className="mb-2 text-sm font-bold text-muted">{pickByAge(ageMode, { kid: "Want more help?", adult: "Next, if you want more" })}</p>
            <div className="grid gap-3">
              {current.next.map((id) => {
                const t = NEXT_TOOLS[id];
                const copy = kid ? t.kid : t.adult;
                return (
                  <div key={id} className="relative">
                    <LinkCard href={t.href} emoji={t.emoji} title={copy.title} description={copy.text} />
                    {kid && (
                      <div className="absolute right-3 top-3">
                        <ReadAloud text={`${copy.title}. ${copy.text}`} />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div>
            <Button variant="ghost" onClick={() => setPicked(null)}>
              {pickByAge(ageMode, { kid: "Pick a different one", adult: "Start over" })}
            </Button>
          </div>
        </section>
      )}

      <SectionTitle>{pickByAge(ageMode, { kid: "Before & after a hard talk", adult: "Before & after a hard talk" })}</SectionTitle>
      <div className="grid gap-3 sm:grid-cols-2">
        {[
          {
            href: "/tools/prepare",
            emoji: "🧭",
            title: pickByAge(ageMode, { kid: "Get ready for a talk", adult: "Get ready for a hard talk" }),
            text: pickByAge(ageMode, {
              kid: "Think it through first, with a card to read.",
              adult: "Think it through alone first, then keep a short card to read from.",
            }),
          },
          {
            href: "/tools/debrief",
            emoji: "🌤️",
            title: pickByAge(ageMode, { kid: "After the talk", adult: "After the talk" }),
            text: pickByAge(ageMode, {
              kid: "Think about how it went. Any answer is okay.",
              adult: "Four quick questions. A hard outcome is welcome here.",
            }),
          },
        ].map((c) => (
          <div key={c.href} className="relative">
            <LinkCard href={c.href} emoji={c.emoji} title={c.title} description={c.text} />
            {kid && (
              <div className="absolute right-3 top-3">
                <ReadAloud text={`${c.title}. ${c.text}`} />
              </div>
            )}
          </div>
        ))}
      </div>

      <SectionTitle>{pickByAge(ageMode, { kid: "More tools", adult: "More tools" })}</SectionTitle>
      <div className="grid gap-3 sm:grid-cols-2">
        {(["calm", "say-it"] as const).map((id) => {
          const t = NEXT_TOOLS[id];
          const copy = kid ? t.kid : t.adult;
          return (
            <div key={id} className="relative">
              <LinkCard href={t.href} emoji={t.emoji} title={copy.title} description={copy.text} />
              {kid && (
                <div className="absolute right-3 top-3">
                  <ReadAloud text={`${copy.title}. ${copy.text}`} />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </Page>
  );
}
