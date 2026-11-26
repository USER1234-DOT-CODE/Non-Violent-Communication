import type { Metadata } from "next";
import { Card, LinkCard, Page, PageHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "Offline",
};

/** Shown when a page isn't saved on this device and there is no connection. */
export default function OfflinePage() {
  return (
    <Page>
      <PageHeader emoji="📡" title="You're offline" subtitle="No problem. These still work:" back={null} />

      <div className="grid gap-3">
        <LinkCard href="/" emoji="🏠" title="Home" description="Your lessons and where to start." />
        <LinkCard href="/tools" emoji="🫶" title="Help now" description="Tools for the moments when something just happened." />
        <LinkCard href="/tools/calm" emoji="😮‍💨" title="I'm upset right now" description="Slow down and name what's going on." />
        <LinkCard href="/reference" emoji="📚" title="Reference library" description="Look up feelings and needs." />
        <LinkCard href="/reference/feelings" emoji="💬" title="Feelings" description="The list of feelings." />
        <LinkCard href="/reference/needs" emoji="🌱" title="Needs" description="The list of needs." />
      </div>

      <Card className="mt-6">
        <p className="text-muted">
          The AI practice partner needs a connection, so it will be available when you are back online.
        </p>
      </Card>
    </Page>
  );
}
