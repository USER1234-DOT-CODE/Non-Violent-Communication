"use client";

import Link from "next/link";
import { Card, Page, PageHeader, Pill } from "@/components/ui";
import { useProgress } from "@/lib/progress";
import { SECTIONS } from "@/lib/site";

type Row = { id: string; name: string; completedAt: string; score?: number };

/** Friendly group name for an activity id prefix such as "games/obs-vs-eval". */
function sectionFor(prefix: string) {
  return SECTIONS.find((s) => s.href.replace(/^\//, "") === prefix);
}

function formatDate(iso: string) {
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? "" : d.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
}

export default function ProgressPage() {
  const { progress } = useProgress();

  const groups = new Map<string, { title: string; emoji: string; order: number; rows: Row[] }>();
  for (const [id, entry] of Object.entries(progress)) {
    const slash = id.indexOf("/");
    const prefix = slash === -1 ? "other" : id.slice(0, slash);
    const section = sectionFor(prefix);
    const key = section ? prefix : "other";
    if (!groups.has(key)) {
      groups.set(key, {
        title: section ? section.title : "Other",
        emoji: section ? section.emoji : "•",
        order: section ? SECTIONS.indexOf(section) : SECTIONS.length,
        rows: [],
      });
    }
    groups.get(key)!.rows.push({
      id,
      name: slash === -1 ? id : id.slice(slash + 1),
      completedAt: entry.completedAt,
      score: entry.score,
    });
  }

  const sorted = [...groups.values()].sort((a, b) => a.order - b.order);
  const total = sorted.reduce((n, g) => n + g.rows.length, 0);

  return (
    <Page>
      <PageHeader
        title="Progress on this device"
        emoji="📈"
        back="/grownups"
        subtitle="Completed activities, grouped by section."
      />

      <Card className="mb-6 border-dashed text-sm">
        <p className="font-bold">Progress is stored only on this device. No accounts, no tracking.</p>
      </Card>

      {total === 0 ? (
        <Card>
          <p className="text-muted">Nothing completed yet on this device.</p>
          <Link href="/learn" className="mt-3 inline-flex min-h-11 items-center font-bold text-primary hover:underline">
            Start with a lesson →
          </Link>
        </Card>
      ) : (
        <div className="space-y-6">
          <p className="text-sm text-muted">
            {total} completed {total === 1 ? "activity" : "activities"}
          </p>
          {sorted.map((g) => (
            <section key={g.title}>
              <h2 className="mb-2 flex items-center gap-2 text-lg font-extrabold">
                <span aria-hidden>{g.emoji}</span>
                {g.title}
              </h2>
              <ul className="space-y-2">
                {g.rows
                  .sort((a, b) => b.completedAt.localeCompare(a.completedAt))
                  .map((r) => (
                    <li key={r.id} className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-line bg-surface p-3">
                      <span>
                        <span className="block font-bold">{r.name}</span>
                        <span className="block text-sm text-muted">{formatDate(r.completedAt)}</span>
                      </span>
                      {r.score !== undefined && <Pill tone="good">Score: {r.score}</Pill>}
                    </li>
                  ))}
              </ul>
            </section>
          ))}
        </div>
      )}

      <div className="mt-8">
        <Link
          href="/learn"
          className="inline-flex min-h-11 items-center justify-center rounded-xl border border-line bg-surface px-4 py-2 font-bold text-ink hover:bg-surface-2"
        >
          Go to lessons
        </Link>
      </div>
    </Page>
  );
}
