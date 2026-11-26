"use client";

import { useCallback, useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Celebration } from "@/components/celebrate";
import { Button, Card, Page, PageHeader, Pill, ReadAloud } from "@/components/ui";
import { pickByAge, useAgeMode } from "@/lib/age-mode";
import { markComplete, useLocalState } from "@/lib/progress";
import { storyById, type ChoiceStyle, type Predict, type StoryChoice, type StoryNode } from "../data";

const STYLE_META: Record<ChoiceStyle, { tone: "warn" | "neutral" | "good"; kid: string; adult: string }> = {
  blaming: { tone: "warn", kid: "Pointing fingers", adult: "Blaming" },
  avoiding: { tone: "neutral", kid: "Walking away", adult: "Avoiding" },
  connecting: { tone: "good", kid: "Caring talk", adult: "Connecting" },
};

/** One step back on the path: the node where the choice was made, plus what was said. */
type Taken = { label: string; style: ChoiceStyle; from: string };

/** Saved on this device only, per story. */
type Reflection = { text?: string; pick?: string };
type Reflections = Record<string, Reflection>;

const TURN_PROMPT = "When could something like this happen in your life? What's one thing you'd say?";
const KID_PICKS = ["👂 I'd listen first", "🤝 I'd ask for what I need", "🙏 I'd say sorry"];

function Bubble({ speaker, emoji, text, mine = false }: { speaker: string; emoji: string; text: string; mine?: boolean }) {
  return (
    <div className={`flex items-end gap-2 sm:gap-3 ${mine ? "flex-row-reverse" : ""}`}>
      <span aria-hidden className="shrink-0 text-5xl leading-none sm:text-6xl">
        {emoji}
      </span>
      <div
        className={`min-w-0 flex-1 rounded-2xl border border-line px-4 py-3 shadow-sm ${
          mine ? "rounded-br-sm bg-primary-soft" : "rounded-bl-sm bg-surface-2"
        }`}
      >
        <p className="text-xs font-bold text-muted">{speaker}</p>
        <p className="mt-0.5 text-lg font-semibold leading-snug">{text}</p>
      </div>
      <ReadAloud text={`${speaker} says: ${text}`} label={`Read ${speaker}'s line aloud`} />
    </div>
  );
}

/** Optional guess before the choices. Tapping a chip never reveals the answer. */
function PredictMoment({ name, predict, guess, onGuess, big }: { name: string; predict: Predict; guess: string | null; onGuess: (g: string | null) => void; big: string }) {
  const { ageMode } = useAgeMode();
  const question = `How do you think ${name} feels right now?`;
  return (
    <div className="rounded-2xl border border-dashed border-primary bg-primary-soft p-4">
      <div className="flex items-start justify-between gap-2">
        <p id="predict-question" className="font-bold">
          {question}
        </p>
        <ReadAloud text={question} label="Read the question aloud" />
      </div>
      <p className="mt-1 text-sm text-muted">
        {pickByAge(ageMode, { kid: "Guess first if you want. Then pick what to say.", adult: "Optional. Guess first, then choose what to say." })}
      </p>
      <div role="group" aria-labelledby="predict-question" className="mt-3 flex flex-wrap gap-2">
        {predict.chips.map((chip) => (
          <Button
            key={chip}
            variant={guess === chip ? "primary" : "secondary"}
            aria-pressed={guess === chip}
            className={`rounded-full ${big}`}
            onClick={() => onGuess(guess === chip ? null : chip)}
          >
            {chip}
          </Button>
        ))}
      </div>
    </div>
  );
}

/** Shown after the player chooses: what the character actually felt and needed. */
function Reveal({ name, predict, guess }: { name: string; predict: Predict; guess: string | null }) {
  const text = `${name} actually felt ${predict.felt}. ${name} needed ${predict.needed}.`;
  const verdict =
    guess === null
      ? null
      : guess === predict.felt
        ? `Your guess, ${guess}, matched.`
        : `You guessed ${guess}. Faces and words can be hard to read, and that's normal.`;
  return (
    <div className="rounded-xl bg-surface p-3">
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="text-sm font-bold text-muted">What {name} actually felt</p>
          <p className="text-lg font-extrabold">{predict.felt}</p>
        </div>
        <ReadAloud text={text} label="Read what they felt and needed aloud" />
      </div>
      <p className="mt-1">
        {name} needed {predict.needed}.
      </p>
      {verdict && <p className="mt-2 text-sm text-muted">{verdict}</p>}
    </div>
  );
}

export default function StoryPlayerPage() {
  const params = useParams<{ storyId: string }>();
  const raw = params.storyId;
  const storyId = Array.isArray(raw) ? raw[0] : raw;
  const story = storyById(storyId ?? "");
  const { ageMode } = useAgeMode();
  const [reflections, saveReflections] = useLocalState<Reflections>("story-reflections", {});

  const [nodeId, setNodeId] = useState<string>(story?.start ?? "");
  const [taken, setTaken] = useState<Taken[]>([]);
  const [picked, setPicked] = useState<StoryChoice | null>(null);
  const [guess, setGuess] = useState<string | null>(null);
  const [dismissedAt, setDismissedAt] = useState<string | null>(null);

  const node = story?.nodes[nodeId] as StoryNode | undefined;
  const isEnding = Boolean(node?.ending);

  // Record the finished story on this device once the player reaches an ending.
  useEffect(() => {
    if (isEnding && story) markComplete(`stories/${story.id}`);
  }, [isEnding, story]);

  // Stable so the Celebration chime does not replay on every render.
  const dismissCelebration = useCallback(() => setDismissedAt(nodeId), [nodeId]);

  if (!story || !node) {
    return (
      <Page>
        <PageHeader title="Story not found" back="/stories" />
        <Card>
          <p>That story doesn&apos;t exist yet.</p>
        </Card>
      </Page>
    );
  }

  const big = ageMode === "kid" ? "min-h-12" : "";
  const name = node.speaker.replace(/\s*\(.*\)$/, "");
  const styleLabel = (style: ChoiceStyle) => pickByAge(ageMode, { kid: STYLE_META[style].kid, adult: STYLE_META[style].adult });
  const saved: Reflection = reflections[story.id] ?? {};

  const updateReflection = (patch: Reflection) => saveReflections({ ...reflections, [story.id]: { ...saved, ...patch } });

  const chooseNext = () => {
    if (!picked) return;
    setTaken((prev) => [...prev, { label: picked.label, style: picked.style, from: nodeId }]);
    setNodeId(picked.next);
    setPicked(null);
    setGuess(null);
  };

  const rewind = () => {
    const last = taken[taken.length - 1];
    if (!last) return;
    setNodeId(last.from);
    setTaken(taken.slice(0, -1));
    setPicked(null);
    setGuess(null);
    setDismissedAt(null);
  };

  const restart = () => {
    setNodeId(story.start);
    setTaken([]);
    setPicked(null);
    setGuess(null);
    setDismissedAt(null);
  };

  return (
    <Page>
      <PageHeader title={story.title} emoji={story.emoji} back="/stories" />

      <section aria-label="Scene" className="space-y-5 rounded-3xl border-2 border-line bg-surface p-4 shadow-sm sm:p-6">
        {node.narration && (
          <div className="flex items-start gap-2 rounded-xl bg-surface-2 p-3">
            <p className="flex-1 italic text-muted">{node.narration}</p>
            <ReadAloud text={node.narration} label="Read the scene aloud" />
          </div>
        )}

        <Bubble speaker={node.speaker} emoji={node.emoji} text={node.text} />

        {picked && (
          <>
            <Bubble speaker={pickByAge(ageMode, { kid: "You", adult: "You" })} emoji="🙋" text={picked.label} mine />

            <div role="status" aria-live="polite" className="space-y-3 rounded-xl border-l-4 border-primary bg-primary-soft p-4">
              {node.predict && <Reveal name={name} predict={node.predict} guess={guess} />}
              <Pill tone={STYLE_META[picked.style].tone}>{styleLabel(picked.style)}</Pill>
              <p className="font-semibold">{picked.why}</p>
              <Button className={`mt-1 ${big}`} onClick={chooseNext}>
                {pickByAge(ageMode, { kid: "Keep going", adult: "Keep going" })} →
              </Button>
            </div>
          </>
        )}

        {!picked && node.choices && (
          <div className="space-y-4">
            {node.predict && <PredictMoment name={name} predict={node.predict} guess={guess} onGuess={setGuess} big={big} />}

            <div>
              <h2 className="mb-3 text-lg font-extrabold">What do you say?</h2>
              <ul className="grid gap-3">
                {node.choices.map((c) => (
                  <li key={c.label} className="flex items-stretch gap-2">
                    <Button
                      variant="secondary"
                      onClick={() => setPicked(c)}
                      className="min-h-14 flex-1 justify-start whitespace-normal py-3 text-left text-base leading-snug"
                    >
                      <span className="mr-1 text-muted" aria-hidden>
                        💬
                      </span>
                      &ldquo;{c.label}&rdquo;
                    </Button>
                    <ReadAloud text={c.label} label="Read this choice aloud" />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </section>

      {node.ending && !picked && (
        <Card className="mt-6">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-sm font-bold text-primary">The end</p>
              <h2 className="mt-1 text-2xl font-extrabold">{node.ending.title}</h2>
            </div>
            <ReadAloud text={`${node.ending.title}. ${node.ending.reflection}`} label="Read the reflection aloud" />
          </div>
          <p className="mt-3 leading-relaxed">{node.ending.reflection}</p>

          <h3 className="mt-6 font-extrabold">Path you took</h3>
          {taken.length === 0 ? (
            <p className="mt-1 text-sm text-muted">No choices were made.</p>
          ) : (
            <ol className="mt-2 space-y-2">
              {taken.map((t, i) => (
                <li key={`${i}-${t.label}`} className="flex flex-wrap items-center gap-2 text-sm">
                  <span className="font-bold text-muted">{i + 1}.</span>
                  <Pill tone={STYLE_META[t.style].tone}>{styleLabel(t.style)}</Pill>
                  <span>&ldquo;{t.label}&rdquo;</span>
                </li>
              ))}
            </ol>
          )}

          <section aria-labelledby="your-turn-title" className="mt-6 rounded-2xl border border-line bg-surface-2 p-4">
            <div className="flex items-start justify-between gap-2">
              <h3 id="your-turn-title" className="text-lg font-extrabold">
                Your turn
              </h3>
              <ReadAloud text={`Your turn. ${TURN_PROMPT}`} label="Read the prompt aloud" />
            </div>
            <p id="your-turn-prompt" className="mt-1">
              {TURN_PROMPT}
            </p>

            {ageMode === "kid" ? (
              <>
                <div role="group" aria-labelledby="your-turn-prompt" className="mt-3 grid gap-2">
                  {KID_PICKS.map((p) => (
                    <div key={p} className="flex items-stretch gap-2">
                      <Button
                        variant={saved.pick === p ? "primary" : "secondary"}
                        aria-pressed={saved.pick === p}
                        className="min-h-12 flex-1 justify-start text-left text-base"
                        onClick={() => updateReflection({ pick: p })}
                      >
                        {p}
                      </Button>
                      <ReadAloud text={p} label={`Read ${p} aloud`} />
                    </div>
                  ))}
                </div>
                {saved.pick && <p role="status" className="mt-3 font-semibold">Saved on this device. Thanks for thinking it through.</p>}
              </>
            ) : (
              <>
                <textarea
                  id="your-turn-text"
                  aria-labelledby="your-turn-prompt"
                  rows={4}
                  maxLength={1000}
                  value={saved.text ?? ""}
                  onChange={(e) => updateReflection({ text: e.target.value })}
                  placeholder="A sentence or two is enough."
                  className="mt-3 w-full rounded-xl border border-line bg-surface p-3 text-base leading-relaxed"
                />
                <p className="mt-1 text-sm text-muted">Saved only on this device.</p>
              </>
            )}
          </section>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Button variant="secondary" className={big} onClick={rewind} disabled={taken.length === 0}>
              {pickByAge(ageMode, { kid: "Rewind, try again", adult: "Rewind to my last choice" })}
            </Button>
            <Button className={big} onClick={restart}>
              Try a different path
            </Button>
            <p className="text-sm text-muted">Saved as finished on this device.</p>
          </div>
        </Card>
      )}

      <Celebration
        show={isEnding && dismissedAt !== nodeId}
        title={pickByAge(ageMode, { kid: "The end!", adult: "Story finished" })}
        onClose={dismissCelebration}
        nextHref="/stories"
        nextLabel={pickByAge(ageMode, { kid: "Pick another story", adult: "More stories" })}
      />
    </Page>
  );
}
