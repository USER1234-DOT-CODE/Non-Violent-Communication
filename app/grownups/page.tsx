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
          description="Two classroom plans with timings, materials, and discussion questions."
        />
        <LinkCard
          href="/grownups/family"
          emoji="🏠"
          title="Family activities"
          description="A dinner check-in and a replay & redo, with tips for when kids don’t want to talk."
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
