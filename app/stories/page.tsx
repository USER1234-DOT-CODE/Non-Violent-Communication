"use client";

import { Page, PageHeader, LinkCard } from "@/components/ui";
import { pickByAge, useAgeMode } from "@/lib/age-mode";
import { useProgress } from "@/lib/progress";
import { STORIES } from "./data";

export default function StoriesPage() {
  const { ageMode } = useAgeMode();
  const { isDone } = useProgress();

  // Kid mode leads with the playground story; everyone else sees the dinner story first.
  const firstAudience = ageMode === "kid" ? "kids" : "grownups";
  const ordered = [...STORIES].sort((a, b) => Number(b.audience === firstAudience) - Number(a.audience === firstAudience));

  return (
    <Page>
      <PageHeader
        emoji="🎭"
        title={pickByAge(ageMode, { kid: "Story scenes", adult: "Story scenes" })}
        subtitle={pickByAge(ageMode, {
          kid: "Pick what to say. Every choice changes what happens next.",
          adult: "Choose what to say. Every choice changes what happens next, and not every path ends well.",
        })}
        back="/"
      />

      <div className="grid gap-3">
        {ordered.map((story) => (
          <LinkCard
            key={story.id}
            href={`/stories/${story.id}`}
            emoji={story.emoji}
            title={story.title}
            description={story.blurb}
            badge={isDone(`stories/${story.id}`) ? pickByAge(ageMode, { kid: "Done!", adult: "Finished" }) : undefined}
          />
        ))}
      </div>
    </Page>
  );
}
