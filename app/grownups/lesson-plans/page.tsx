"use client";

import Link from "next/link";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Button, Card, Page, PageHeader, Pill } from "@/components/ui";
import { LESSON_PLANS, type LessonPlan } from "../data";
import { PresentMode } from "./PresentMode";

function printAllPlans() {
  document.querySelectorAll("details").forEach((d) => {
    d.open = true;
  });
  window.print();
}

function PlanCard({ plan }: { plan: LessonPlan }) {
  return (
    <details className="group rounded-2xl border border-line bg-surface shadow-sm open:shadow">
      <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 p-5 [&::-webkit-details-marker]:hidden">
        <span>
          <span className="block text-lg font-extrabold">{plan.title}</span>
          <span className="mt-1 flex flex-wrap gap-2">
            <Pill tone="primary">{plan.ages}</Pill>
            <Pill>{plan.minutes}</Pill>
          </span>
        </span>
        <span aria-hidden className="text-muted transition group-open:rotate-180">
          ▾
        </span>
      </summary>

      <div className="space-y-6 border-t border-line p-5">
        <div className="print:hidden">
          <Link
            href={`/grownups/lesson-plans?present=${plan.id}`}
            className="inline-flex min-h-11 items-center justify-center rounded-xl bg-primary px-4 py-2 font-bold text-primary-ink hover:opacity-90"
          >
            Present this plan (projector view) →
          </Link>
        </div>

        <section>
          <h3 className="mb-1 font-extrabold">Objective</h3>
          <p className="text-muted">{plan.objective}</p>
        </section>

        <section>
          <h3 className="mb-2 font-extrabold">Materials</h3>
          <ul className="list-disc space-y-1 pl-5 text-muted">
            {plan.materials.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
        </section>

        <section>
          <h3 className="mb-2 font-extrabold">Step by step</h3>
          <ol className="space-y-3">
            {plan.steps.map((s) => (
              <li key={s.at} className="rounded-xl bg-surface-2 p-3">
                <p className="text-sm font-bold text-primary">{s.at}</p>
                <p className="font-bold">{s.title}</p>
                <p className="mt-1 text-sm text-muted">{s.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section>
          <h3 className="mb-2 font-extrabold">Using Heartwise during this lesson</h3>
          <ul className="space-y-2">
            {plan.appLinks.map((a) => (
              <li key={a.href} className="rounded-xl border border-line p-3">
                <Link href={a.href} className="font-bold text-primary hover:underline">
                  {a.label} →
                </Link>
                <p className="text-sm text-muted">{a.how}</p>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h3 className="mb-2 font-extrabold">Discussion questions</h3>
          <ul className="list-disc space-y-1 pl-5 text-muted">
            {plan.discussion.map((q) => (
              <li key={q}>{q}</li>
            ))}
          </ul>
        </section>

        <section className="rounded-xl bg-good-soft p-4">
          <h3 className="font-extrabold">Social-emotional learning</h3>
          <p className="text-sm font-bold">{plan.sel.skills}</p>
          <p className="mt-1 text-sm">{plan.sel.note}</p>
        </section>
      </div>
    </details>
  );
}

function LessonPlansList() {
  const params = useSearchParams();
  const presentId = params.get("present");
  const presented = presentId ? LESSON_PLANS.find((p) => p.id === presentId) : undefined;

  if (presented) {
    return <PresentMode plan={presented} />;
  }

  return (
    <Page>
      <PageHeader
        title="Lesson plans"
        emoji="📋"
        back="/grownups"
        subtitle="Two classroom plans, one for younger and one for older students. Open a plan to see the steps, or present it on a projector."
      />

      {presentId && (
        <Card className="mb-4 border-warn bg-warn-soft print:hidden">
          <p className="text-sm font-bold">We could not find a plan called “{presentId}”. Pick one below.</p>
        </Card>
      )}

      <div className="mb-4 print:hidden">
        <Button variant="secondary" onClick={printAllPlans}>
          🖨️ Print
        </Button>
      </div>

      <div className="space-y-4">
        {LESSON_PLANS.map((plan) => (
          <PlanCard key={plan.id} plan={plan} />
        ))}
      </div>

      <Card className="mt-6 print:hidden">
        <p className="text-sm text-muted">
          Tip: the Print button opens every plan before printing, so the whole lesson lands on paper. For a projector, use
          “Present this plan”: one step per screen, large text, arrow keys to move, and a timer you start yourself.
        </p>
      </Card>
    </Page>
  );
}

export default function LessonPlansPage() {
  return (
    <Suspense fallback={null}>
      <LessonPlansList />
    </Suspense>
  );
}
