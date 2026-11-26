"use client";

import { useCallback, useState } from "react";
import { Button, Card, Page, PageHeader, ReadAloud, Steps } from "@/components/ui";
import { Celebration } from "@/components/celebrate";
import { pickByAge, useAgeMode } from "@/lib/age-mode";
import { markComplete, useLocalState } from "@/lib/progress";
import { PREP_FIELDS, type PrepField } from "../data";
import { Question, TextField, useAutoRead } from "../shared";

/** Saved on this device only. Keeps the last three cards. */
type PrepCard = {
  id: string;
  savedAt: string;
  happened: string;
  feeling: string;
  need: string;
  ask: string;
  theirs: string;
};
type Answers = Record<PrepField["id"], string>;
const EMPTY_ANSWERS: Answers = { happened: "", feeling: "", need: "", ask: "", theirs: "" };

/** Kid mode: three simple steps. "Need" is folded into the feeling step. */
const KID_STEPS: { title: string; emoji: string; ids: PrepField["id"][] }[] = [
  { title: "What happened?", emoji: "👀", ids: ["happened"] },
  { title: "How I feel, and what matters to me", emoji: "💛", ids: ["feeling", "need"] },
  { title: "What would I like?", emoji: "🙏", ids: ["ask"] },
];

/** Get ready for a hard talk: think alone first, then make a card to read from. */
export default function PreparePage() {
  const { ageMode } = useAgeMode();
  const kid = ageMode === "kid";

  const [answers, setAnswers] = useState<Answers>(EMPTY_ANSWERS);
  const [step, setStep] = useState(0);
  const [view, setView] = useState<"write" | "card">("write");
  const [shownId, setShownId] = useState<string | null>(null);
  const [celebrate, setCelebrate] = useState(false);
  const [storedCards, saveCards] = useLocalState<PrepCard[]>("prep-cards", []);
  const cards = Array.isArray(storedCards) ? storedCards : [];

  const intro = pickByAge(ageMode, {
    kid: "Think first, all by yourself. Then make a card to read from.",
    adult: "Think it through alone first. Nothing you write here leaves this device.",
  });
  useAutoRead(kid, intro);

  const fieldById = (id: PrepField["id"]) => PREP_FIELDS.find((f) => f.id === id)!;
  const set = (id: PrepField["id"]) => (v: string) => setAnswers((a) => ({ ...a, [id]: v }));
  const hasAnything = Object.values(answers).some((v) => v.trim().length > 0);

  const shownCard = cards.find((c) => c.id === shownId) ?? cards[0];

  function makeCard() {
    const card: PrepCard = {
      id: Date.now().toString(36),
      savedAt: new Date().toISOString(),
      happened: answers.happened.trim(),
      feeling: answers.feeling.trim(),
      need: answers.need.trim(),
      ask: answers.ask.trim(),
      theirs: answers.theirs.trim(),
    };
    saveCards([card, ...cards].slice(0, 3));
    markComplete("tools/prepare");
    setShownId(card.id);
    setView("card");
    setCelebrate(true);
  }

  const closeCelebrate = useCallback(() => setCelebrate(false), []);

  function startNew() {
    setAnswers(EMPTY_ANSWERS);
    setStep(0);
    setView("write");
  }

  const labelFor = (id: PrepField["id"]) => (kid ? fieldById(id).kid.title : fieldById(id).adult.title);

  return (
    <Page>
      <PageHeader
        emoji="🧭"
        title={pickByAge(ageMode, { kid: "Get ready for a talk", adult: "Get ready for a hard talk" })}
        subtitle={view === "write" ? intro : pickByAge(ageMode, { kid: "Your card. Read it during the talk.", adult: "Your card. Keep it in view during the talk." })}
      />

      {view === "write" && !kid && (
        <form
          className="grid gap-5"
          onSubmit={(e) => {
            e.preventDefault();
            if (hasAnything) makeCard();
          }}
        >
          {PREP_FIELDS.map((f) => (
            <TextField
              key={f.id}
              id={`prep-${f.id}`}
              label={f.adult.title}
              prompt={f.adult.prompt}
              placeholder={f.adult.placeholder}
              value={answers[f.id]}
              onChange={set(f.id)}
              rows={f.id === "theirs" ? 2 : 3}
            />
          ))}
          <div>
            <Button type="submit" disabled={!hasAnything}>
              Make my card
            </Button>
          </div>
        </form>
      )}

      {view === "write" && kid && (
        <div className="grid gap-5">
          <Steps current={step} total={KID_STEPS.length} />
          <div className="grid gap-5">
            {KID_STEPS[step].ids.map((id) => {
              const f = fieldById(id);
              return (
                <TextField
                  key={id}
                  id={`prep-${id}`}
                  label={`${KID_STEPS[step].emoji} ${f.kid.title}`}
                  prompt={f.kid.prompt}
                  placeholder={f.kid.placeholder}
                  value={answers[id]}
                  onChange={set(id)}
                  readText={`${f.kid.title}. ${f.kid.prompt}`}
                />
              );
            })}
          </div>
          <div className="flex flex-wrap gap-3">
            <Button variant="secondary" onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0}>
              ← Back
            </Button>
            {step < KID_STEPS.length - 1 ? (
              <Button onClick={() => setStep((s) => s + 1)}>Next →</Button>
            ) : (
              <Button onClick={makeCard} disabled={!hasAnything}>
                Make my card 🎉
              </Button>
            )}
          </div>
        </div>
      )}

      {view === "card" && shownCard && (
        <section aria-label="Your card" className="grid gap-4">
          <Card className="border-primary">
            <div className="grid gap-4">
              {PREP_FIELDS.map((f) => {
                const text = shownCard[f.id];
                if (!text || (kid && f.id === "theirs")) return null;
                return (
                  <div key={f.id}>
                    <p className="text-sm font-bold text-muted">
                      {f.emoji} {labelFor(f.id)}
                    </p>
                    <p className="mt-1 text-xl font-semibold leading-snug">{text}</p>
                  </div>
                );
              })}
            </div>
            <div className="mt-4 flex items-center gap-2">
              <ReadAloud
                label="Read my card aloud"
                text={PREP_FIELDS.filter((f) => !(kid && f.id === "theirs"))
                  .map((f) => (shownCard[f.id] ? `${labelFor(f.id)}. ${shownCard[f.id]}` : ""))
                  .filter(Boolean)
                  .join(" ")}
              />
              <span className="text-sm text-muted">{pickByAge(ageMode, { kid: "Read it aloud", adult: "Read aloud" })}</span>
            </div>
          </Card>

          <div className="flex flex-wrap gap-3">
            <Button variant="secondary" onClick={() => { setStep(0); setView("write"); }}>
              {pickByAge(ageMode, { kid: "Change my answers", adult: "Edit my answers" })}
            </Button>
            <Button variant="ghost" onClick={startNew}>
              {pickByAge(ageMode, { kid: "Start a new one", adult: "Start a new card" })}
            </Button>
          </div>

          {cards.length > 1 && (
            <div>
              <p className="mb-2 text-sm font-bold text-muted">
                {pickByAge(ageMode, { kid: "Your other cards", adult: "Saved on this device (last three)" })}
              </p>
              <div className="flex flex-wrap gap-2">
                {cards.map((c) => (
                  <Button
                    key={c.id}
                    variant={c.id === shownCard.id ? "primary" : "secondary"}
                    onClick={() => setShownId(c.id)}
                    aria-pressed={c.id === shownCard.id}
                  >
                    {new Date(c.savedAt).toLocaleDateString(undefined, { month: "short", day: "numeric" })}
                  </Button>
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      {view === "card" && !shownCard && <Question>Your card is empty.</Question>}

      <Celebration
        show={celebrate}
        onClose={closeCelebrate}
        emoji="🧭"
        title={pickByAge(ageMode, { kid: "Ready!", adult: "Card ready" })}
        message={pickByAge(ageMode, {
          kid: "You thought it through first. That's the hard part!",
          adult: "Thinking it through first is the hard part. Keep the card in view.",
        })}
      />
    </Page>
  );
}
