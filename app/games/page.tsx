"use client";

import { Page, PageHeader, LinkCard } from "@/components/ui";
import { pickByAge, useAgeMode } from "@/lib/age-mode";
import { useProgress } from "@/lib/progress";
import { SORT_GAMES } from "./data";

export default function GamesPage() {
  const { ageMode } = useAgeMode();
  const { progress } = useProgress();

  return (
    <Page>
      <PageHeader
        title="Games"
        emoji="🧩"
        subtitle={pickByAge(ageMode, {
          kid: "Pick a game and sort the cards. There's no clock, so take your time.",
          adult: "Quick sorting games for telling observations apart from judgments and feelings apart from thoughts. No timers.",
        })}
      />

      <h2 className="mb-3 text-lg font-extrabold">Sorting</h2>
      <div className="grid gap-3">
        {SORT_GAMES.map((game) => {
          const total = pickByAge(ageMode, { kid: game.items.kid, adult: game.items.adult }).length;
          const score = progress[`games/${game.id}`]?.score;
          return (
            <LinkCard
              key={game.id}
              href={`/games/${game.id}`}
              emoji={game.emoji}
              title={game.title}
              description={pickByAge(ageMode, { kid: game.kidDescription, adult: game.description })}
              badge={score !== undefined ? `Best ${score}/${total}` : undefined}
            />
          );
        })}
      </div>
    </Page>
  );
}
