"use client";

import { Card, Page, PageHeader, ReadAloud } from "@/components/ui";
import { useAgeMode, pickByAge } from "@/lib/age-mode";
import { COMPONENTS } from "@/lib/nvc-data";
import { FOUR_PARTS } from "../data";

export default function FourPartsPage() {
  const { ageMode } = useAgeMode();

  return (
    <Page>
      <PageHeader
        emoji="🧩"
        title={pickByAge(ageMode, { kid: "A way to say it", adult: "The four parts" })}
        subtitle={pickByAge(ageMode, {
          kid: "Four parts that help you say how you feel.",
          adult: "Four parts that make a clear, caring message.",
        })}
        back="/reference"
      />

      <div className="space-y-4">
        {COMPONENTS.map((c) => {
          const note = FOUR_PARTS[c.id];
          const explain = pickByAge(ageMode, note.explain);
          return (
            <div key={c.id} id={`part-${c.id}`} className="scroll-mt-6">
            <Card>
              <div className="flex items-start gap-3">
                <span aria-hidden className="text-4xl leading-none">
                  {c.emoji}
                </span>
                <div className="min-w-0 flex-1">
                  <h2 className="text-xl font-extrabold">{pickByAge(ageMode, { kid: c.kidLabel, adult: c.label })}</h2>
                  <p className="mt-1 text-muted">{explain}</p>
                </div>
                <ReadAloud text={explain} />
              </div>

              <div className="mt-4 space-y-3">
                {note.examples.map((ex, i) => {
                  const pair = pickByAge(ageMode, { kid: ex.kid, adult: ex.adult });
                  return (
                    <div key={i} className="rounded-xl bg-surface-2 p-3">
                      <p>
                        <span className="font-bold">{pickByAge(ageMode, { kid: "Not this:", adult: "Instead of:" })}</span>{" "}
                        <span className="italic">“{pair.insteadOf}”</span>
                      </p>
                      <p className="mt-1">
                        <span className="font-bold text-primary">{pickByAge(ageMode, { kid: "Say this:", adult: "Try:" })}</span>{" "}
                        <span className="italic">“{pair.tryThis}”</span>
                      </p>
                    </div>
                  );
                })}
              </div>
            </Card>
            </div>
          );
        })}
      </div>
    </Page>
  );
}
