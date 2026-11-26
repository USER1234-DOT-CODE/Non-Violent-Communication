import { LinkCard, Page, PageHeader } from "@/components/ui";

export default function GrownupsPage() {
  return (
    <Page>
      <PageHeader
        title="Parents & teachers"
        emoji="🍎"
        subtitle="Ready-to-use lesson plans, family activities, and a look at progress on this device."
      />
      <div className="grid gap-3">
        <LinkCard
          href="/grownups/lesson-plans"
          emoji="📋"
          title="Lesson plans"
          description="Two classroom plans with timings, materials, and discussion questions. Present any plan on a projector."
        />
        <LinkCard
          href="/grownups/casel"
          emoji="🧭"
          title="CASEL alignment"
          description="How each kind of Heartwise activity maps to the five social and emotional learning competencies."
        />
        <LinkCard
          href="/grownups/pilot"
          emoji="🔬"
          title="How we’ll know it works"
          description="A four-week pilot plan: measures, expected effects and evidence tiers. A plan, not results."
        />
        <LinkCard
          href="/grownups/family"
          emoji="🏠"
          title="Family activities"
          description="A dinner check-in, a replay & redo, tips for reluctant talkers, and teens & privacy."
        />
        <LinkCard
          href="/grownups/progress"
          emoji="📈"
          title="Progress on this device"
          description="See what has been completed here. Stored only on this device."
        />
        <LinkCard
          href="/grownups/licensing"
          emoji="🏫"
          title="Licensing"
          description="Bring Heartwise to your family, school, or organization."
        />
      </div>
    </Page>
  );
}
