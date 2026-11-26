import { Card, Page, PageHeader, Pill } from "@/components/ui";
import { FAMILY_ACTIVITIES, TEEN_PRIVACY } from "../data";

export default function FamilyPage() {
  return (
    <Page>
      <PageHeader
        title="Family activities"
        emoji="🏠"
        back="/grownups"
        subtitle="Two short practices you can do at home, with steps and tips for reluctant talkers."
      />

      <div className="space-y-6">
        {FAMILY_ACTIVITIES.map((a) => (
          <Card key={a.id}>
            <h2 className="text-xl font-extrabold">{a.title}</h2>
            <div className="mt-2 flex flex-wrap gap-2">
              <Pill tone="primary">{a.time}</Pill>
              {a.parts.map((p) => (
                <Pill key={p} tone="accent">
                  {p}
                </Pill>
              ))}
            </div>
            <p className="mt-3 text-muted">{a.intro}</p>
            <p className="mt-2 text-sm font-bold">When: {a.when}</p>

            <h3 className="mb-2 mt-5 font-extrabold">Steps</h3>
            <ol className="list-decimal space-y-2 pl-5">
              {a.steps.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>

            <div className="mt-5 rounded-xl bg-primary-soft p-4">
              <h3 className="mb-2 font-extrabold text-primary">When kids don&apos;t want to talk</h3>
              <ul className="list-disc space-y-2 pl-5 text-sm">
                {a.tips.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          </Card>
        ))}
      </div>

      <section aria-labelledby="teens-privacy-heading" className="mt-10">
        <h2 id="teens-privacy-heading" className="mb-2 text-xl font-extrabold">
          Teens &amp; privacy
        </h2>
        <p className="mb-4 text-muted">{TEEN_PRIVACY.intro}</p>

        <div className="grid gap-4 md:grid-cols-2">
          <Card>
            <h3 className="font-extrabold text-good">What a parent can see</h3>
            <ul className="mt-2 list-disc space-y-2 pl-5 text-sm">
              {TEEN_PRIVACY.canSee.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </Card>
          <Card>
            <h3 className="font-extrabold text-warn">What a parent cannot see</h3>
            <ul className="mt-2 list-disc space-y-2 pl-5 text-sm">
              {TEEN_PRIVACY.cannotSee.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </Card>
        </div>

        <Card className="mt-4 bg-primary-soft">
          <p className="text-sm font-bold">{TEEN_PRIVACY.honest}</p>
        </Card>

        <Card className="mt-4">
          <h3 className="font-extrabold">A script for talking with a teen</h3>
          <p className="mt-1 text-sm text-muted">Adapt the words to you. Say it before anything changes on the device.</p>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm">
            {TEEN_PRIVACY.script.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ol>
        </Card>
      </section>
    </Page>
  );
}
