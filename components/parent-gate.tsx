"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type ReactNode } from "react";
import { useAgeMode } from "@/lib/age-mode";
import { Button } from "./ui";

/**
 * Parental gate: a check most young kids can't pass, used only at real boundaries
 * (leaving the kid space, settings, grown-up pages, outside links). App stores require
 * this pattern for kids' apps.
 */
const WORDS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine"];

function makeQuestion() {
  const a = 6 + Math.floor(Math.random() * 4);
  const b = 6 + Math.floor(Math.random() * 4);
  return { text: `${WORDS[a]} times ${WORDS[b]}`, answer: a * b };
}

type GateProps = { open: boolean; onPass: () => void; onCancel: () => void; reason?: string };

export function ParentGate(props: GateProps) {
  // The random question is only made once the gate opens (never during pre-rendering).
  if (!props.open) return null;
  return <GateDialog {...props} />;
}

function GateDialog({ onPass, onCancel, reason }: GateProps) {
  const [q, setQ] = useState(makeQuestion);
  const [value, setValue] = useState("");
  const [wrong, setWrong] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (Number(value) === q.answer) {
      setValue("");
      setWrong(false);
      setQ(makeQuestion());
      onPass();
    } else {
      setWrong(true);
      setValue("");
      setQ(makeQuestion());
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 p-4" role="dialog" aria-modal="true" aria-labelledby="gate-title">
      <form onSubmit={submit} className="w-full max-w-sm rounded-3xl bg-surface p-6 shadow-xl">
        <p className="text-3xl" aria-hidden>
          🔒
        </p>
        <h2 id="gate-title" className="mt-1 text-xl font-extrabold">
          Grown-ups only
        </h2>
        <p className="mt-1 text-sm text-muted">{reason ?? "Please ask a grown-up to help with this part."}</p>
        <label className="mt-4 block font-bold" htmlFor="gate-answer">
          What is {q.text}?
        </label>
        <input
          id="gate-answer"
          inputMode="numeric"
          autoComplete="off"
          autoFocus
          value={value}
          onChange={(e) => setValue(e.target.value.replace(/\D/g, ""))}
          className="mt-2 w-full rounded-xl border border-line bg-background px-3 py-2 text-lg"
        />
        {wrong && (
          <p role="status" className="mt-2 text-sm text-warn">
            Not quite. Here is a new one.
          </p>
        )}
        <div className="mt-4 flex gap-2">
          <Button type="button" variant="secondary" onClick={onCancel} className="flex-1">
            Go back
          </Button>
          <Button type="submit" className="flex-1">
            Continue
          </Button>
        </div>
      </form>
    </div>
  );
}

/** A link that asks for the parental gate first when the app is in kid mode. */
export function GatedLink({ href, children, className, reason }: { href: string; children: ReactNode; className?: string; reason?: string }) {
  const { ageMode } = useAgeMode();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  if (ageMode !== "kid") {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }
  return (
    <>
      <button type="button" className={className} onClick={() => setOpen(true)}>
        {children}
      </button>
      <ParentGate
        open={open}
        reason={reason}
        onCancel={() => setOpen(false)}
        onPass={() => {
          setOpen(false);
          router.push(href);
        }}
      />
    </>
  );
}
