"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Button, Card, Page, PageHeader, Pill, ReadAloud } from "@/components/ui";
import { pickByAge, useAgeMode } from "@/lib/age-mode";
import { markComplete } from "@/lib/progress";
import { storyById, type ChoiceStyle, type StoryChoice, type StoryNode } from "../data";

const STYLE_META: Record<ChoiceStyle, { tone: "warn" | "neutral" | "good"; kid: string; adult: string }> = {
  blaming: { tone: "warn", kid: "Pointing fingers", adult: "Blaming" },
  avoiding: { tone: "neutral", kid: "Walking away", adult: "Avoiding" },
  connecting: { tone: "good", kid: "Caring talk", adult: "Connecting" },
};

type Taken = { label: string; style: ChoiceStyle };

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

export default function StoryPlayerPage() {
  const params = useParams<{ storyId: string }>();
  const raw = params.storyId;
  const storyId = Array.isArray(raw) ? raw[0] : raw;
  const story = storyById(storyId ?? "");
  const { ageMode } = useAgeMode();

  const [nodeId, setNodeId] = useState<string>(story?.start ?? "");
  const [taken, setTaken] = useState<Taken[]>([]);
  const [picked, setPicked] = useState<StoryChoice | null>(null);

  const node = story?.nodes[nodeId] as StoryNode | undefined;
  const isEnding = Boolean(node?.ending);

  // Record the finished story on this device once the player reaches an ending.
  useEffect(() => {
    if (isEnding && story) markComplete(`stories/${story.id}`);
  }, [isEnding, story]);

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

  const styleLabel = (style: ChoiceStyle) => pickByAge(ageMode, { kid: STYLE_META[style].kid, adult: STYLE_META[style].adult });

  const chooseNext = () => {
    if (!picked) return;
    setTaken((prev) => [...prev, { label: picked.label, style: picked.style }]);
    setNodeId(picked.next);
    setPicked(null);
  };

  const restart = () => {
    setNodeId(story.start);
    setTaken([]);
    setPicked(null);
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

            <div role="status" aria-live="polite" className="rounded-xl border-l-4 border-primary bg-primary-soft p-4">
              <Pill tone={STYLE_META[picked.style].tone}>{styleLabel(picked.style)}</Pill>
              <p className="mt-2 font-semibold">{picked.why}</p>
              <Button className="mt-3" onClick={chooseNext}>
                {pickByAge(ageMode, { kid: "Keep going", adult: "Keep going" })} →
              </Button>
            </div>
          </>
        )}

        {!picked && node.choices && (
          <div>
            <h2 className="mb-3 text-lg font-extrabold">{pickByAge(ageMode, { kid: "What do you say?", adult: "What do you say?" })}</h2>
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
        )}
      </section>

      {node.ending && !picked && (
        <Card className="mt-6">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-sm font-bold text-primary">{pickByAge(ageMode, { kid: "The end", adult: "The end" })}</p>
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

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Button onClick={restart}>Try a different path</Button>
            <p className="text-sm text-muted">Saved as finished on this device.</p>
          </div>
        </Card>
      )}
    </Page>
  );
}
