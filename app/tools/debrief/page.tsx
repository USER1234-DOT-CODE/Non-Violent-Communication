"use client";

import { useCallback, useState } from "react";
import { Button, Card, Page, PageHeader, ReadAloud, Steps } from "@/components/ui";
import { Celebration } from "@/components/celebrate";
import { pickByAge, useAgeMode } from "@/lib/age-mode";
import { markComplete } from "@/lib/progress";
import { FACES } from "../data";
import { TextField, useAutoRead } from "../shared";

/** Questions are optional. A hard outcome is welcome; nothing is graded. Nothing is saved. */

const Q = {
  rating: {
    adult: "How did it go?",
    kid: "How did it go?",
  },
  worked: {
    adult: "What worked, even a little?",
    kid: "What helped?",
    adultPrompt: "Small things count. 'I stayed calm for the first minute' is a win.",
    kidPrompt: "Anything that helped.",
    placeholder: "e.g. 'I took a breath before I spoke.'",
  },
  next: {
    adult: "What would you try next time?",
    kid: "What will I try next time?",
    adultPrompt: "One change is plenty.",
    kidPrompt: "One thing to try.",
    placeholder: "e.g. 'Ask for a time to talk, not right after it happens.'",
  },
  kind: {
    adult: "One kind thing to tell yourself",
    kid: "One nice thing to tell myself",
    adultPrompt: "Something you'd say to a friend in the same spot.",
    kidPrompt: "Something kind about you.",
    placeholder: "e.g. 'I stayed in the hard part, even when it was uncomfortable.'",
  },
};

export default function DebriefPage() {
  const { ageMode } = useAgeMode();
  const kid = ageMode === "kid";

  const [rating, setRating] = useState<number | null>(null);
  const [worked, setWorked] = useState("");
  const [next, setNext] = useState("");
  const [kind, setKind] = useState("");
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const [celebrate, setCelebrate] = useState(false);

  const intro = pickByAge(ageMode, {
    kid: "Think about how it went. Any answer is okay.",
    adult: "Four quick questions. A hard outcome is welcome here. Nothing is graded.",
  });
  useAutoRead(kid, intro);

  const hasAnything = rating !== null || [worked, next, kind].some((v) => v.trim().length > 0);
  const closeCelebrate = useCallback(() => setCelebrate(false), []);

  function save() {
    markComplete("tools/debrief");
    setDone(true);
    setCelebrate(true);
  }

  function startOver() {
    setRating(null);
    setWorked("");
    setNext("");
    setKind("");
    setStep(0);
    setDone(false);
  }

  const face = FACES.find((f) => f.value === rating);
  const faceGroup = (
    <div role="group" aria-labelledby="rating-q" className="grid grid-cols-5 gap-2">
      {FACES.map((f) => {
        const active = f.value === rating;
        return (
          <button
            key={f.value}
            type="button"
            aria-pressed={active}
            onClick={() => setRating(f.value)}
            className={`flex min-h-24 flex-col items-center justify-center gap-1 rounded-2xl border-2 p-1 text-center transition ${
              active ? "border-primary bg-primary-soft" : "border-line bg-surface hover:border-primary"
            }`}
          >
            <span aria-hidden className="text-3xl leading-none sm:text-4xl">
              {f.emoji}
            </span>
            <span className="text-xs font-bold leading-tight sm:text-sm">{kid ? f.kid : f.adult}</span>
          </button>
        );
      })}
    </div>
  );

  return (
    <Page>
      <PageHeader
        emoji="🌤️"
        title={pickByAge(ageMode, { kid: "After the talk", adult: "After the talk" })}
        subtitle={done ? pickByAge(ageMode, { kid: "You looked back on it. Nice.", adult: "Nothing here is saved. Reflecting is the practice." }) : intro}
      />

      {!done && !kid && (
        <form
          className="grid gap-6"
          onSubmit={(e) => {
            e.preventDefault();
            if (hasAnything) save();
          }}
        >
          <section className="grid gap-2">
            <h2 id="rating-q" className="text-lg font-extrabold">
              1. {Q.rating.adult}
            </h2>
            {faceGroup}
          </section>

          <TextField
            id="debrief-worked"
            label={`2. ${Q.worked.adult}`}
            prompt={Q.worked.adultPrompt}
            placeholder={Q.worked.placeholder}
            value={worked}
            onChange={setWorked}
          />
          <TextField
            id="debrief-next"
            label={`3. ${Q.next.adult}`}
            prompt={Q.next.adultPrompt}
            placeholder={Q.next.placeholder}
            value={next}
            onChange={setNext}
          />
          <TextField
            id="debrief-kind"
            label={`4. ${Q.kind.adult}`}
            prompt={Q.kind.adultPrompt}
            placeholder={Q.kind.placeholder}
            value={kind}
            onChange={setKind}
          />

          <div>
            <Button type="submit" disabled={!hasAnything}>
              Save reflection
            </Button>
          </div>
        </form>
      )}

      {!done && kid && (
        <div className="grid gap-5">
          <Steps current={step} total={3} />

          {step === 0 && (
            <section className="grid gap-3">
              <div className="flex items-start justify-between gap-2">
                <h2 id="rating-q" className="text-lg font-extrabold">
                  😊 {Q.rating.kid}
                </h2>
                <ReadAloud text={Q.rating.kid} />
              </div>
              {faceGroup}
              {face && <p className="text-base font-bold">{face.kid}</p>}
            </section>
          )}

          {step === 1 && (
            <div className="grid gap-5">
              <TextField
                id="debrief-worked"
                label={`👍 ${Q.worked.kid}`}
                prompt={Q.worked.kidPrompt}
                placeholder={Q.worked.placeholder}
                value={worked}
                onChange={setWorked}
                readText={`${Q.worked.kid}. ${Q.worked.kidPrompt}`}
              />
              <TextField
                id="debrief-next"
                label={`🌱 ${Q.next.kid}`}
                prompt={Q.next.kidPrompt}
                placeholder={Q.next.placeholder}
                value={next}
                onChange={setNext}
                readText={`${Q.next.kid}. ${Q.next.kidPrompt}`}
              />
            </div>
          )}

          {step === 2 && (
            <TextField
              id="debrief-kind"
              label={`💛 ${Q.kind.kid}`}
              prompt={Q.kind.kidPrompt}
              placeholder={Q.kind.placeholder}
              value={kind}
              onChange={setKind}
              readText={`${Q.kind.kid}. ${Q.kind.kidPrompt}`}
            />
          )}

          <div className="flex flex-wrap gap-3">
            <Button variant="secondary" onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0}>
              ← Back
            </Button>
            {step < 2 ? (
              <Button onClick={() => setStep((s) => s + 1)}>Next →</Button>
            ) : (
              <Button onClick={save} disabled={!hasAnything}>
                Done 🎉
              </Button>
            )}
          </div>
        </div>
      )}

      {done && (
        <section aria-label="Your reflection" className="grid gap-4">
          <Card>
            <div className="grid gap-4">
              {rating !== null && (
                <div>
                  <p className="text-sm font-bold text-muted">{kid ? Q.rating.kid : Q.rating.adult}</p>
                  <p className="mt-1 text-lg font-semibold">
                    {face?.emoji} {kid ? face?.kid : face?.adult}
                  </p>
                </div>
              )}
              {[
                { q: kid ? Q.worked.kid : Q.worked.adult, a: worked },
                { q: kid ? Q.next.kid : Q.next.adult, a: next },
                { q: kid ? Q.kind.kid : Q.kind.adult, a: kind },
              ]
                .filter((x) => x.a.trim())
                .map((x) => (
                  <div key={x.q}>
                    <p className="text-sm font-bold text-muted">{x.q}</p>
                    <p className="mt-1 text-lg leading-snug">{x.a.trim()}</p>
                  </div>
                ))}
            </div>
          </Card>
          <div>
            <Button variant="secondary" onClick={startOver}>
              {pickByAge(ageMode, { kid: "Start again", adult: "Start a new reflection" })}
            </Button>
          </div>
        </section>
      )}

      <Celebration
        show={celebrate}
        onClose={closeCelebrate}
        emoji="🌤️"
        title={pickByAge(ageMode, { kid: "You did it!", adult: "Reflection saved" })}
        message={pickByAge(ageMode, {
          kid: "Looking back is how we get better at hard things.",
          adult: "Looking back is how the next one gets easier.",
        })}
      />
    </Page>
  );
}
