"use client";

import { useState } from "react";
import { Button, Card, Page, PageHeader } from "@/components/ui";
import { useAgeMode } from "@/lib/age-mode";

/**
 * Tester feedback. Nothing is sent by the app: testers copy or share their answers
 * with the person who shared the link. If NEXT_PUBLIC_FEEDBACK_URL is set (for example a
 * Google Form), a button to open it is shown as well.
 */
const FEEDBACK_URL = process.env.NEXT_PUBLIC_FEEDBACK_URL;

const WHO = ["A kid (with a grown-up helping)", "A teen", "A parent", "A teacher or counselor", "An adult, for myself"];
const QUESTIONS = [
  { id: "tried", label: "What did you try?", placeholder: "For example: the setup, a lesson, the practice partner, Help now…" },
  { id: "liked", label: "What did you like or find useful?", placeholder: "Anything that felt helpful, kind, or fun." },
  { id: "confusing", label: "What was confusing, annoying, or broken?", placeholder: "Where did you get stuck? What would you change?" },
  { id: "real", label: "Could you see yourself using this in real life? When?", placeholder: "For example: after an argument, at bedtime, in class…" },
] as const;

type Answers = Record<(typeof QUESTIONS)[number]["id"], string>;
const EMPTY: Answers = { tried: "", liked: "", confusing: "", real: "" };

export default function FeedbackPage() {
  const { ageMode } = useAgeMode();
  const [who, setWho] = useState("");
  const [rating, setRating] = useState(0);
  const [answers, setAnswers] = useState<Answers>(EMPTY);
  const [status, setStatus] = useState("");

  const text = [
    "Heartwise test feedback",
    who && `I tested as: ${who}`,
    `App mode: ${ageMode}`,
    rating ? `How likely to use it again (1–5): ${rating}` : "",
    ...QUESTIONS.map((q) => (answers[q.id].trim() ? `${q.label}\n${answers[q.id].trim()}` : "")),
  ]
    .filter(Boolean)
    .join("\n\n");

  const hasContent = Boolean(who || rating || Object.values(answers).some((a) => a.trim()));

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setStatus("Copied! Paste it into a message to the person who shared this link.");
    } catch {
      setStatus("Couldn't copy automatically. Select the text in the preview below and copy it.");
    }
  }

  async function share() {
    try {
      await navigator.share({ title: "Heartwise feedback", text });
      setStatus("Thanks for sharing your feedback!");
    } catch {
      // The person closed the share sheet; nothing to do.
    }
  }

  const canShare = typeof navigator !== "undefined" && "share" in navigator;

  return (
    <Page>
      <PageHeader emoji="🧪" title="Share your feedback" subtitle="Thanks for testing! Every answer is optional. Nothing here is sent anywhere by the app." />

      {FEEDBACK_URL && (
        <Card className="mb-4">
          <p className="font-bold">Prefer a form?</p>
          <a
            href={FEEDBACK_URL}
            target="_blank"
            rel="noreferrer"
            className="mt-2 inline-flex min-h-11 items-center rounded-xl bg-primary px-4 font-bold text-primary-ink hover:opacity-90"
          >
            Open the feedback form ↗
          </a>
        </Card>
      )}

      <Card>
        <fieldset>
          <legend className="font-bold">Who were you testing as?</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {WHO.map((w) => (
              <label key={w} className={`inline-flex min-h-11 cursor-pointer items-center rounded-full border px-3 text-sm font-semibold ${who === w ? "border-primary bg-primary-soft text-primary" : "border-line bg-surface"}`}>
                <input type="radio" name="who" value={w} checked={who === w} onChange={() => setWho(w)} className="sr-only" />
                {w}
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="mt-5">
          <legend className="font-bold">How likely are you to use it again?</legend>
          <div className="mt-2 flex gap-2">
            {[1, 2, 3, 4, 5].map((n) => (
              <label key={n} className={`inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border font-bold ${rating === n ? "border-primary bg-primary text-primary-ink" : "border-line bg-surface"}`}>
                <input type="radio" name="rating" value={n} checked={rating === n} onChange={() => setRating(n)} className="sr-only" />
                {n}
              </label>
            ))}
          </div>
          <p className="mt-1 text-xs text-muted">1 = not likely, 5 = very likely</p>
        </fieldset>

        {QUESTIONS.map((q) => (
          <div key={q.id} className="mt-5">
            <label htmlFor={`fb-${q.id}`} className="font-bold">
              {q.label}
            </label>
            <textarea
              id={`fb-${q.id}`}
              rows={3}
              value={answers[q.id]}
              placeholder={q.placeholder}
              onChange={(e) => setAnswers({ ...answers, [q.id]: e.target.value })}
              className="mt-2 w-full rounded-xl border border-line bg-background p-3"
            />
          </div>
        ))}
      </Card>

      <Card className="mt-4">
        <p className="font-bold">Send it</p>
        <p className="mt-1 text-sm text-muted">Copy your answers, or share them straight to a message or email, to the person who sent you this link.</p>
        <div className="mt-3 flex flex-wrap gap-2">
          <Button onClick={copy} disabled={!hasContent}>
            Copy my feedback
          </Button>
          {canShare && (
            <Button variant="secondary" onClick={share} disabled={!hasContent}>
              Share…
            </Button>
          )}
        </div>
        {status && (
          <p role="status" className="mt-3 text-sm text-good">
            {status}
          </p>
        )}
        {hasContent && <pre className="mt-4 max-h-60 overflow-auto whitespace-pre-wrap rounded-xl bg-surface-2 p-3 text-xs">{text}</pre>}
      </Card>
    </Page>
  );
}
