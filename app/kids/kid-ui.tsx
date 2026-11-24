"use client";

import { canSpeak, speak } from "@/lib/speech";

/**
 * Big read-aloud button for kids. The shared ReadAloud is 36px, which is too small
 * for the 64px minimum tap target in the Kids corner.
 */
export function KidReadAloud({ text }: { text: string }) {
  return (
    <button
      type="button"
      onClick={() => {
        if (canSpeak()) speak(text);
      }}
      aria-label="Read aloud"
      title="Read aloud"
      className="inline-flex min-h-16 min-w-16 shrink-0 items-center justify-center rounded-full bg-accent-soft text-3xl transition hover:opacity-80 active:scale-95"
    >
      <span aria-hidden>🔊</span>
    </button>
  );
}

/** Pip's speech bubble. Shows what Pip is saying and reads it aloud on request. */
export function PipBubble({ text }: { text: string }) {
  return (
    <div role="status" aria-live="polite" className="flex items-center gap-3 rounded-3xl bg-primary-soft p-4">
      <span aria-hidden className="shrink-0 text-5xl">
        🦉
      </span>
      <p className="flex-1 text-lg font-bold leading-snug">{text}</p>
      <KidReadAloud text={text} />
    </div>
  );
}
