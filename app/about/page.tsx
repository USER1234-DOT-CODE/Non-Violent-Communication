"use client";

import type { ReactNode } from "react";
import { GatedLink } from "@/components/parent-gate";
import { Card, Page, PageHeader, ReadAloud } from "@/components/ui";
import { useAgeMode } from "@/lib/age-mode";
import { SAFETY_NOTICE } from "@/lib/ai/safety";
import { ACCESSIBILITY, ACCESSIBILITY_REPORT, ACCESSIBILITY_TARGET, AI_FACTS, KID_INTRO, STORED_ON_DEVICE } from "./data";

function AboutCard({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <Card>
      <section aria-labelledby={id}>
        <h2 id={id} className="mb-3 text-lg font-extrabold">
          {title}
        </h2>
        {children}
      </section>
    </Card>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export default function AboutPage() {
  const { ageMode } = useAgeMode();
  const isKid = ageMode === "kid";

  return (
    <Page>
      <PageHeader title="Privacy & about" emoji="🔐" subtitle="What this app stores, how the AI works, and who made it." />

      <div className="grid gap-4">
        {isKid && (
          <Card className="bg-primary-soft">
            <div className="flex items-start gap-3">
              <p className="flex-1 text-lg font-bold">{KID_INTRO}</p>
              <ReadAloud text={KID_INTRO} />
            </div>
          </Card>
        )}

        <AboutCard id="stored-heading" title="What’s stored, and where">
          <p className="mb-3 text-sm leading-relaxed">
            Everything is saved only in this browser on this device, in its local storage. There are no accounts, no ads, and no analytics or trackers.
          </p>
          <ul className="mb-4 space-y-2 text-sm">
            {STORED_ON_DEVICE.map((item) => (
              <li key={item.label}>
                <span className="font-bold">{item.label}:</span> <span className="text-muted">{item.detail}</span>
              </li>
            ))}
          </ul>
          <p className="text-sm">
            To erase all of it, go to{" "}
            <GatedLink href="/settings" className="font-bold text-primary underline" reason="Settings are for grown-ups. Ask a grown-up to help you erase things.">
              Settings
            </GatedLink>
            .
          </p>
        </AboutCard>

        <AboutCard id="ai-heading" title="When the AI is on">
          <Bullets items={AI_FACTS} />
        </AboutCard>

        <AboutCard id="safety-heading" title="Safety">
          <p className="mb-3 text-sm leading-relaxed">
            Heartwise is not therapy and not crisis support. It can’t check on you or get help for you. If you may be in danger or feel unsafe, reach out to someone now.
          </p>
          <ul className="space-y-2 text-sm">
            {SAFETY_NOTICE.resources.map((r) => (
              <li key={r.label}>
                <span className="font-bold">{r.label}:</span> <span>{r.detail}</span>
              </li>
            ))}
          </ul>
        </AboutCard>

        <AboutCard id="a11y-heading" title="Accessibility">
          <ul className="mb-4 space-y-2 text-sm">
            {ACCESSIBILITY.map((item) => (
              <li key={item.label}>
                <span className="font-bold">{item.label}:</span> <span className="text-muted">{item.detail}</span>
              </li>
            ))}
          </ul>
          <p className="mb-2 text-sm leading-relaxed">{ACCESSIBILITY_TARGET}</p>
          <p className="text-sm leading-relaxed">{ACCESSIBILITY_REPORT}</p>
        </AboutCard>

        <AboutCard id="credits-heading" title="Credits">
          <div className="space-y-3 text-sm leading-relaxed">
            <p>
              Nonviolent Communication (NVC) was developed by Marshall B. Rosenberg. The Center for Nonviolent Communication (CNVC) carries on his work at{" "}
              {isKid ? (
                <span className="font-bold">cnvc.org</span>
              ) : (
                <a href="https://www.cnvc.org" target="_blank" rel="noopener noreferrer" className="font-bold text-primary underline">
                  cnvc.org
                </a>
              )}
              .
            </p>
            <p>
              Heartwise is an independent prototype inspired by NVC. Heartwise is not affiliated with or endorsed by CNVC, and its content was not written by
              CNVC-certified trainers.
            </p>
            <p>To learn NVC well, practice with a certified trainer.</p>
          </div>
        </AboutCard>

        <AboutCard id="proto-heading" title="Working title and prototype">
          <p className="text-sm leading-relaxed">
            Heartwise is a working title and may change. This is a prototype: wide and shallow on purpose, with about two examples of each kind of activity.
            It is not therapy or crisis support.
          </p>
        </AboutCard>
      </div>
    </Page>
  );
}
