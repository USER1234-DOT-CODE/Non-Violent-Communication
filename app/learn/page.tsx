"use client";

import Link from "next/link";
import { Page, PageHeader, Card, Pill } from "@/components/ui";
import { pickByAge, useAgeMode, type AgeMode } from "@/lib/age-mode";
import { useProgress } from "@/lib/progress";
import { UNITS, type Unit } from "./data";

export default function LearnHubPage() {
  const { ageMode } = useAgeMode();
  const { isDone } = useProgress();

  return (
    <Page>
      <PageHeader
        emoji="📚"
        title={pickByAge(ageMode, { kid: "Learn", adult: "Learn NVC" })}
        subtitle={pickByAge(ageMode, {
          kid: "Short lessons. One screen at a time.",
          adult: "Short, one-screen-at-a-time lessons for the core parts of NVC.",
        })}
      />

      <ul className="grid gap-3">
        {UNITS.map((unit) => (
          <li key={unit.id}>
            <UnitCard unit={unit} done={unit.built && isDone(`learn/${unit.id}`)} ageMode={ageMode} />
          </li>
        ))}
      </ul>
    </Page>
  );
}

function UnitCard({ unit, done, ageMode }: { unit: Unit; done: boolean; ageMode: AgeMode }) {
  const title = pickByAge(ageMode, { kid: unit.kidTitle, adult: unit.title });
  const blurb = pickByAge(ageMode, unit.blurb);

  if (!unit.built) {
    return (
      <Card className="flex items-start gap-3 opacity-70">
        <span aria-hidden className="text-3xl leading-none">
          {unit.emoji}
        </span>
        <div className="flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="font-bold">{title}</h2>
            <Pill>Coming soon</Pill>
          </div>
          <p className="mt-0.5 text-sm text-muted">{blurb}</p>
        </div>
      </Card>
    );
  }

  return (
    <Link
      href={`/learn/${unit.id}`}
      className="group flex min-h-16 items-start gap-3 rounded-2xl border border-line bg-surface p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-primary hover:shadow"
    >
      <span aria-hidden className="text-3xl leading-none">
        {unit.emoji}
      </span>
      <span className="flex-1">
        <span className="flex flex-wrap items-center gap-2 font-bold group-hover:text-primary">
          {title}
          {done && (
            <Pill tone="good">
              <span aria-hidden>✓</span> <span>Done</span>
            </Pill>
          )}
        </span>
        <span className="mt-0.5 block text-sm text-muted">{blurb}</span>
      </span>
    </Link>
  );
}
