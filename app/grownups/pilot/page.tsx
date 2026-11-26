import { Card, Page, PageHeader, Pill } from "@/components/ui";
import { EFFECT_EXPECTATION, ESSA_TIERS, PILOT_MEASURES, PILOT_SUMMARY, PILOT_WEEKS, WHERE_WE_STAND } from "./data";

export default function PilotPage() {
  return (
    <Page>
      <PageHeader
        title="How we’ll know it works"
        emoji="🔬"
        back="/grownups"
        subtitle="A plain-language plan for a four-week pilot. It is a plan, not results."
      />

      <Card className="mb-6 border-warn bg-warn-soft">
        <p className="font-extrabold">This is a plan. It is not results.</p>
        <p className="mt-1 text-sm">No pilot has been run yet. Nothing on this page is a finding about whether Heartwise works.</p>
      </Card>

      <p className="mb-6 text-muted">{PILOT_SUMMARY}</p>

      <section aria-labelledby="weeks-heading" className="mb-8">
        <h2 id="weeks-heading" className="mb-3 text-lg font-extrabold">
          The four weeks
        </h2>
        <ol className="space-y-3">
          {PILOT_WEEKS.map((w) => (
            <li key={w.title} className="rounded-2xl border border-line bg-surface p-4">
              <Pill tone="primary">{w.when}</Pill>
              <p className="mt-2 font-extrabold">{w.title}</p>
              <p className="mt-1 text-sm text-muted">{w.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="measures-heading" className="mb-8">
        <h2 id="measures-heading" className="mb-3 text-lg font-extrabold">
          What we will measure
        </h2>
        <div className="grid gap-3">
          {PILOT_MEASURES.map((m) => (
            <Card key={m.name}>
              <h3 className="font-extrabold">{m.name}</h3>
              <p className="mt-1 text-sm font-bold">{m.what}</p>
              <p className="mt-2 text-sm text-muted">{m.how}</p>
            </Card>
          ))}
        </div>
      </section>

      <section aria-labelledby="effects-heading" className="mb-8">
        <h2 id="effects-heading" className="mb-3 text-lg font-extrabold">
          Expected effects
        </h2>
        <Card>
          <p>{EFFECT_EXPECTATION}</p>
        </Card>
      </section>

      <section aria-labelledby="essa-heading" className="mb-8">
        <h2 id="essa-heading" className="mb-1 text-lg font-extrabold">
          Evidence tiers (ESSA)
        </h2>
        <p className="mb-3 text-sm text-muted">
          The Every Student Succeeds Act ranks evidence for school programs in four tiers. Districts often need this for federally
          funded purchases.
        </p>
        <ul className="space-y-2">
          {ESSA_TIERS.map((t) => (
            <li key={t.tier} className="rounded-xl border border-line bg-surface p-3">
              <span className="font-extrabold">
                {t.tier}: {t.name}.
              </span>{" "}
              <span className="text-sm">{t.meaning}</span>
            </li>
          ))}
        </ul>
        <Card className="mt-4">
          <p className="text-sm">{WHERE_WE_STAND}</p>
        </Card>
      </section>

      <section aria-labelledby="join-heading">
        <h2 id="join-heading" className="mb-2 text-lg font-extrabold">
          Want to be part of a pilot?
        </h2>
        <p className="text-sm text-muted">
          Pilots are not open yet. Nothing is enrolled from this page. Interest can go through the inquiry form on the licensing
          page, which in this prototype sends nothing.
        </p>
      </section>
    </Page>
  );
}
