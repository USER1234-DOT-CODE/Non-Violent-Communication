"use client";

import { LinkCard, Page, PageHeader } from "@/components/ui";
import { pickByAge, useAgeMode } from "@/lib/age-mode";

export default function ReflectHubPage() {
  const { ageMode } = useAgeMode();

  return (
    <Page>
      <PageHeader
        emoji="🪞"
        title={pickByAge(ageMode, { kid: "Think & listen", adult: "Reflect & listen" })}
        subtitle={pickByAge(ageMode, {
          kid: "Write about your day, try a small mission, or listen to a calm guide.",
          adult: "Journal what happened, try a real-life mission, or listen to a guided session.",
        })}
      />
      <div className="grid gap-3">
        <LinkCard
          href="/reflect/journal"
          emoji="📓"
          title={pickByAge(ageMode, { kid: "My journal", adult: "Journal" })}
          description={pickByAge(ageMode, {
            kid: "Write what happened and how you felt.",
            adult: "A guided entry: facts, feelings, needs, and requests.",
          })}
        />
        <LinkCard
          href="/reflect/missions"
          emoji="🧭"
          title={pickByAge(ageMode, { kid: "Real-life missions", adult: "Real-life missions" })}
          description={pickByAge(ageMode, {
            kid: "Small things to try this week.",
            adult: "Two weekly missions to practice in your day-to-day life.",
          })}
        />
        <LinkCard
          href="/reflect/listen"
          emoji="🎧"
          title={pickByAge(ageMode, { kid: "Listen", adult: "Listen" })}
          description={pickByAge(ageMode, {
            kid: "Calm voice guides to listen to.",
            adult: "Guided audio sessions for people who prefer listening to reading.",
          })}
        />
      </div>
    </Page>
  );
}
