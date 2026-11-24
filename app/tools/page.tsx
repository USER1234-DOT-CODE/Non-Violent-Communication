"use client";

import Link from "next/link";
import { Page, PageHeader, ReadAloud } from "@/components/ui";
import { pickByAge, useAgeMode } from "@/lib/age-mode";

/** In-the-moment tools: for the times when something just happened and you need help right now. */
export default function ToolsPage() {
  const { ageMode } = useAgeMode();

  const cards = [
    {
      href: "/tools/calm",
      emoji: "😮‍💨",
      title: "I'm upset right now",
      text: pickByAge(ageMode, {
        kid: "Take a breath with me, then name what's going on inside you.",
        adult: "About 60 seconds to slow down, name what's going on, and find what matters.",
      }),
    },
    {
      href: "/tools/say-it",
      emoji: "🗣️",
      title: "Help me say it",
      text: pickByAge(ageMode, {
        kid: "Find the right words to tell someone how you feel.",
        adult: "Turn a hard moment into a clear, kind sentence you can say out loud.",
      }),
    },
  ];

  return (
    <Page>
      <PageHeader
        emoji="🧰"
        title="Tools for right now"
        subtitle={pickByAge(ageMode, {
          kid: "Pick the one that fits how you feel.",
          adult: "Pick the one that fits. Nothing you type here is saved.",
        })}
      />

      <div className="grid gap-4">
        {cards.map((c) => (
          <div key={c.href} className="relative">
            <Link
              href={c.href}
              className="group flex min-h-40 flex-col justify-center gap-3 rounded-3xl border border-line bg-surface p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-primary hover:shadow"
            >
              <span aria-hidden className="text-5xl leading-none">
                {c.emoji}
              </span>
              <span className="text-2xl font-extrabold tracking-tight group-hover:text-primary">{c.title}</span>
              <span className="text-muted">{c.text}</span>
            </Link>
            {ageMode === "kid" && (
              <div className="absolute right-4 top-4">
                <ReadAloud text={`${c.title}. ${c.text}`} />
              </div>
            )}
          </div>
        ))}
      </div>
    </Page>
  );
}
