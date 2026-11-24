import { Card, LinkCard } from "@/components/ui";

/** Shown instead of the AI practice partner in kid mode. */
export function KidCard() {
  return (
    <Card>
      <p className="text-lg font-extrabold">💛 The practice partner is for teens and grown-ups</p>
      <p className="mt-1 text-sm text-muted">Here are some things to try instead:</p>
      <div className="mt-4 grid gap-3">
        <LinkCard href="/stories" emoji="📖" title="Story scenes" description="Read along and pick what happens next." />
        <LinkCard href="/drills" emoji="🎯" title="Drills" description="Practice the four parts with quick, friendly games." />
      </div>
    </Card>
  );
}
