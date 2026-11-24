"use client";

import Link from "next/link";
import { useEffect } from "react";
import { Card, Page, PageHeader } from "@/components/ui";
import { useProgress } from "@/lib/progress";
import { speak, stopSpeaking } from "@/lib/speech";
import { GRUMBLE, PIP } from "./data";
import { KidReadAloud, PipBubble } from "./kid-ui";

const GREETING = `${PIP.greeting} Tap a game.`;

export default function KidsCorner() {
  const { isDone } = useProgress();

  useEffect(() => {
    speak(GREETING);
    return () => stopSpeaking();
  }, []);

  return (
    <Page>
      <PageHeader title="Kids corner" emoji="🌈" back="/" />

      <PipBubble text={GREETING} />

      <div className="mt-6 flex flex-col gap-4">
        <Link
          href="/kids/faces"
          className="flex min-h-28 items-center gap-4 rounded-3xl border-2 border-primary bg-primary-soft p-5 text-2xl font-extrabold text-primary transition active:scale-95"
        >
          <span aria-hidden className="text-5xl">
            😊
          </span>
          <span className="flex-1">Feelings faces</span>
          {isDone("kids/faces") && <span aria-hidden className="text-3xl">⭐</span>}
        </Link>

        <Link
          href="/kids/body"
          className="flex min-h-28 items-center gap-4 rounded-3xl border-2 border-accent bg-accent-soft p-5 text-2xl font-extrabold text-accent transition active:scale-95"
        >
          <span aria-hidden className="text-5xl">
            🧍
          </span>
          <span className="flex-1">Body check-in</span>
          {isDone("kids/body") && <span aria-hidden className="text-3xl">⭐</span>}
        </Link>
      </div>

      <div className="mt-8">
        <Card className="flex items-center gap-4">
          <span aria-hidden className="shrink-0 text-5xl">
            🦡
          </span>
          <p className="flex-1 text-base leading-snug text-muted">{GRUMBLE.line}</p>
          <KidReadAloud text={GRUMBLE.line} />
        </Card>
      </div>
    </Page>
  );
}
