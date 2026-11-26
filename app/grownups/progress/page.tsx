"use client";

import Link from "next/link";
import { Card, Page, PageHeader, Pill } from "@/components/ui";
import { useAgeMode } from "@/lib/age-mode";
import { useHabits } from "@/lib/habits";
import { useProgress } from "@/lib/progress";
import { unitProgress, unitsFor } from "@/lib/path";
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
  const { progress, isDone } = useProgress();
  const { week, daysThisWeek, practicedToday } = useHabits();
  const { ageMode } = useAgeMode();
  const units = unitsFor(ageMode);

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

      <section aria-labelledby="rhythm-heading" className="mb-8">
        <h2 id="rhythm-heading" className="mb-1 text-lg font-extrabold">
          This week’s rhythm
        </h2>
        <p className="mb-3 text-sm text-muted">
          {daysThisWeek === 0
            ? "No practice days yet this week. That is fine; rest days are part of the plan."
            : `${daysThisWeek} of 7 days practiced this week. Rest days are part of the plan, too.`}
          {practicedToday ? " Today counts." : ""}
        </p>
        <ol className="grid grid-cols-7 gap-1.5" aria-label="Practice days, Monday to Sunday">
          {week.map((d) => (
            <li
              key={d.key}
              className={`flex flex-col items-center justify-center rounded-xl border p-2 text-center text-xs font-bold ${
                d.done ? "border-good bg-good-soft text-good" : "border-line bg-surface text-muted"
              } ${d.isToday ? "ring-2 ring-primary" : ""}`}
            >
              <span>{d.label}</span>
              <span aria-hidden className="mt-1 text-base">
                {d.done ? "●" : d.isFuture ? "·" : "○"}
              </span>
              <span className="sr-only">{d.done ? "practiced" : d.isFuture ? "upcoming" : "rest day"}</span>
            </li>
          ))}
        </ol>
        <p className="mt-2 text-xs text-muted">● practiced, ○ rest day, · upcoming. Nothing is lost by missing a day.</p>
      </section>

      <section aria-labelledby="path-heading" className="mb-8">
        <h2 id="path-heading" className="mb-1 text-lg font-extrabold">
          Your path so far
        </h2>
        <p className="mb-3 text-sm text-muted">
          The path is a suggested order, not a checklist you must finish. Pick up any step, in any order.
        </p>
        <div className="space-y-3">
          {units.map((u) => {
            const { done, total: count } = unitProgress(u, isDone);
            const pct = count === 0 ? 0 : Math.round((done / count) * 100);
            return (
              <Card key={u.id}>
                <div className="flex items-center justify-between gap-3">
                  <h3 className="flex items-center gap-2 font-extrabold">
                    <span aria-hidden>{u.emoji}</span>
                    {u.title}
                  </h3>
                  <span className="text-sm font-bold text-muted">
                    {done} of {count} done
                  </span>
                </div>
                <p className="mt-1 text-sm text-muted">{u.goal}</p>
                <div
                  role="progressbar"
                  aria-label={`${u.title} progress`}
                  aria-valuemin={0}
                  aria-valuemax={count}
                  aria-valuenow={done}
                  aria-valuetext={`${done} of ${count} steps done`}
                  className="mt-3 h-3 w-full overflow-hidden rounded-full bg-surface-2"
                >
                  <div className="h-full rounded-full bg-primary" style={{ width: `${pct}%` }} />
                </div>
              </Card>
            );
          })}
        </div>
        <p className="mt-3 text-sm text-muted">Every step you finish counts, and every finished unit is a real step forward.</p>
      </section>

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
