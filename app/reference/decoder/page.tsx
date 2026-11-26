"use client";

import Link from "next/link";
import { useState } from "react";
import { Button, Card, Page, PageHeader, ReadAloud } from "@/components/ui";
import { useAgeMode, pickByAge } from "@/lib/age-mode";
import { ALL_FEELINGS, FAUX_FEELINGS, feelingById, needById } from "@/lib/nvc-data";
import { FAUX_KIDS } from "../data";
import { tapClass } from "../memory";

/** Turn "I feel Ignored!" into "ignored". */
function normalize(raw: string) {
  return raw
    .toLowerCase()
    .replace(/[^a-z\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/^i (feel|am) (like )?/, "")
    .replace(/^(feel|like) /, "")
    .trim();
}

export default function DecoderPage() {
  const { ageMode } = useAgeMode();
  const [input, setInput] = useState("");
  const word = normalize(input);
  const faux = word ? FAUX_FEELINGS.find((f) => f.phrase === word) : undefined;
  const plainFeeling = word && !faux ? ALL_FEELINGS.find((f) => f.word === word || f.kidWord === word) : undefined;

  return (
    <Page>
      <PageHeader
        emoji="🔍"
        title={pickByAge(ageMode, { kid: "Feeling decoder", adult: "Faux-feelings decoder" })}
        subtitle={pickByAge(ageMode, {
          kid: "Some words sound like feelings but are really about someone else.",
          adult: "Some words sound like feelings but are really judgments. Here is what may be underneath.",
        })}
        back="/reference"
      />

      <form onSubmit={(e) => e.preventDefault()} className="space-y-3">
        <label htmlFor="decoder-input" className="block text-sm font-bold text-muted">
          I feel ___
        </label>
        <input
          id="decoder-input"
          type="text"
          autoComplete="off"
          autoCapitalize="none"
          spellCheck={false}
          enterKeyHint="done"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={pickByAge(ageMode, { kid: "try: ignored", adult: "e.g. ignored, disrespected" })}
          className="min-h-12 w-full rounded-2xl border border-line bg-surface px-4 text-lg shadow-sm focus:border-primary focus:outline-none"
        />
      </form>

      <div className="mt-4">
        <p className="mb-2 text-sm font-bold text-muted">{pickByAge(ageMode, { kid: "Tap one", adult: "Or tap a common one" })}</p>
        <div className="flex flex-wrap gap-2">
          {FAUX_FEELINGS.map((f) => (
            <Button key={f.id} variant="secondary" onClick={() => setInput(f.phrase)} aria-pressed={word === f.phrase}>
              {f.phrase}
            </Button>
          ))}
        </div>
      </div>

      <div role="status" aria-live="polite" className="mt-6">
        {faux && (
          <Card>
            <div className="flex items-start justify-between gap-2">
              <p className="text-lg font-bold">
                {pickByAge(ageMode, {
                  kid: FAUX_KIDS[faux.id] ?? faux.whyFaux,
                  adult: faux.whyFaux,
                })}
              </p>
              <ReadAloud text={pickByAge(ageMode, { kid: FAUX_KIDS[faux.id] ?? faux.whyFaux, adult: faux.whyFaux })} />
            </div>

            <h2 className="mb-2 mt-5 text-sm font-bold text-muted">
              {pickByAge(ageMode, { kid: "Feelings that might be inside", adult: "Likely feelings underneath" })}
            </h2>
            <div className="flex flex-wrap gap-2">
              {faux.likelyFeelings.map((id) => {
                const f = feelingById(id);
                if (!f) return null;
                return (
                  <Link
                    key={id}
                    href={`/reference/feelings#${id}`}
                    className={`inline-flex ${tapClass(ageMode)} items-center gap-2 rounded-full border-2 bg-surface px-4 font-bold hover:bg-surface-2`}
                    style={{ borderColor: f.group.color }}
                  >
                    <span aria-hidden>{f.emoji}</span>
                    {pickByAge(ageMode, { kid: f.kidWord, adult: f.word })}
                  </Link>
                );
              })}
            </div>

            <h2 className="mb-2 mt-5 text-sm font-bold text-muted">
              {pickByAge(ageMode, { kid: "Things that matter", adult: "Likely needs underneath" })}
            </h2>
            <div className="flex flex-wrap gap-2">
              {faux.likelyNeeds.map((id) => {
                const n = needById(id);
                if (!n) return null;
                return (
                  <Link
                    key={id}
                    href={`/reference/needs#${id}`}
                    className={`inline-flex ${tapClass(ageMode)} items-center gap-2 rounded-full border border-line bg-surface px-4 font-bold hover:bg-surface-2`}
                  >
                    <span aria-hidden>{n.group.emoji}</span>
                    {pickByAge(ageMode, { kid: n.kidWord, adult: n.word })}
                  </Link>
                );
              })}
            </div>
          </Card>
        )}

        {plainFeeling && (
          <Card>
            <p className="font-bold">
              {pickByAge(ageMode, {
                kid: `“${plainFeeling.kidWord}” is a feeling word, so there’s nothing to decode.`,
                adult: `“${plainFeeling.word}” is a feeling, not a judgment, so there is nothing to decode.`,
              })}
            </p>
            <Link href={`/reference/feelings#${plainFeeling.id}`} className={`mt-3 inline-flex ${tapClass(ageMode)} items-center font-bold text-primary underline`}>
              {pickByAge(ageMode, { kid: "See it on the Feelings page →", adult: "See it on the Feelings page →" })}
            </Link>
          </Card>
        )}

        {word && !faux && !plainFeeling && (
          <Card>
            <p className="font-bold">
              {pickByAge(ageMode, {
                kid: `Hmm, we don’t know “${word}” yet. Try a word from the buttons above.`,
                adult: `We don’t have “${word}” in the decoder yet. Try one of the common words above, or browse the feelings list.`,
              })}
            </p>
            <Link href="/reference/feelings" className={`mt-3 inline-flex ${tapClass(ageMode)} items-center font-bold text-primary underline`}>
              {pickByAge(ageMode, { kid: "Look at the Feelings list →", adult: "Browse the Feelings list →" })}
            </Link>
          </Card>
        )}
      </div>
    </Page>
  );
}
