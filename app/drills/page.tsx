"use client";

import { LinkCard, Page, PageHeader, ReadAloud } from "@/components/ui";
import { pickByAge, useAgeMode } from "@/lib/age-mode";
import { useProgress } from "@/lib/progress";
import { drillsFor } from "./data";

export default function DrillsPage() {
  const { ageMode } = useAgeMode();
  const { isDone } = useProgress();
  const drills = drillsFor(ageMode);
  const subtitle = pickByAge(ageMode, {
    kid: "Turn a mean-sounding sentence into a kind one.",
    adult: "Rewrite a blaming sentence as a connecting one, then get coaching.",
  });

  return (
    <Page>
      <PageHeader title="Translation drills" emoji="🔁" subtitle={subtitle} />
      {ageMode === "kid" && (
        <div className="-mt-3 mb-4 flex justify-end">
          <ReadAloud text={subtitle} label="Read the instructions aloud" />
        </div>
      )}
      <div className="space-y-3">
        {drills.map((d) => {
          const done = isDone(`drills/${d.id}`);
          return (
            <LinkCard
              key={d.id}
              href={`/drills/${d.id}`}
              title={d.title}
              description={`“${d.blame}”`}
              emoji={d.emoji}
              badge={done ? "✓ Done" : undefined}
            />
          );
        })}
      </div>
    </Page>
  );
}
