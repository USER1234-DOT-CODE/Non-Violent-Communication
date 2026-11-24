"use client";

import Link from "next/link";
import { Page, PageHeader, Pill } from "@/components/ui";
import { PERSONAS } from "@/lib/ai/personas";
import { useAgeMode } from "@/lib/age-mode";
import { KidCard } from "./kid-card";

const DIFFICULTY_LABEL = { gentle: "Gentle", realistic: "Realistic" } as const;

export default function PracticeIndexPage() {
  const { ageMode } = useAgeMode();

  if (ageMode === "kid") {
    return (
      <Page>
        <PageHeader title="Practice partner" emoji="💬" subtitle="Talk through a real situation, then get gentle coaching." />
        <KidCard />
      </Page>
    );
  }

  const people = PERSONAS.filter((p) => p.ages.some((a) => a === ageMode));

  return (
    <Page>
      <PageHeader
        title="Practice partner"
        emoji="💬"
        subtitle="Talk through a real situation with a role-play partner, then get gentle coaching on the four parts."
      />
      <p className="mb-4 text-sm text-muted">Pick someone to practice with.</p>
      <ul className="space-y-3">
        {people.map((p) => (
          <li key={p.id}>
            <Link
              href={`/practice/${p.id}`}
              className="group block rounded-2xl border border-line bg-surface p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-primary hover:shadow"
            >
              <div className="flex items-start gap-3">
                <span aria-hidden className="text-4xl leading-none">
                  {p.emoji}
                </span>
                <div className="flex-1">
                  <p className="flex flex-wrap items-center gap-2 text-lg font-extrabold group-hover:text-primary">
                    {p.name}
                    <Pill>{p.relationship}</Pill>
                    <Pill tone={p.difficulty === "gentle" ? "good" : "warn"}>Difficulty: {DIFFICULTY_LABEL[p.difficulty]}</Pill>
                  </p>
                  <p className="mt-2 text-sm">{p.situation}</p>
                  <p className="mt-2 text-sm text-muted">
                    <span className="font-bold text-ink">Goal: </span>
                    {p.goal}
                  </p>
                </div>
              </div>
              <span className="mt-4 inline-flex min-h-11 items-center font-bold text-primary">Start practice →</span>
            </Link>
          </li>
        ))}
      </ul>
    </Page>
  );
}
