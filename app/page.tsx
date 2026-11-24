"use client";

import { LinkCard, Page, SectionTitle } from "@/components/ui";
import { useAgeMode } from "@/lib/age-mode";
import { COMPONENTS } from "@/lib/nvc-data";
import { APP_NAME, APP_TAGLINE, SECTIONS, type Section } from "@/lib/site";

const GROUP_LABELS: Record<Section["group"], string> = {
  learn: "Learn",
  practice: "Practice",
  help: "Help & reference",
  more: "More",
};

export default function Home() {
  const { ageMode } = useAgeMode();
  const isKid = ageMode === "kid";
  const sections = SECTIONS.filter((s) => !isKid || s.kidSafe);
  const groups = (Object.keys(GROUP_LABELS) as Section["group"][]).filter((g) => sections.some((s) => s.group === g));

  return (
    <Page>
      <section className="rounded-3xl bg-primary-soft p-6">
        <p className="text-sm font-bold uppercase tracking-wide text-primary">Welcome to {APP_NAME}</p>
        <h1 className="mt-1 text-2xl font-extrabold sm:text-3xl">
          {isKid ? "Let's learn kind and honest words!" : APP_TAGLINE}
        </h1>
        <p className="mt-2 text-muted">
          {isKid
            ? "Four steps help you tell people how you feel, and listen to them too."
            : "A practical way of talking and listening built on four parts. No book required."}
        </p>
        <ol className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {COMPONENTS.map((c, i) => (
            <li key={c.id} className="rounded-xl bg-surface p-3 text-sm">
              <span className="text-xl" aria-hidden>
                {c.emoji}
              </span>
              <p className="font-bold">
                {i + 1}. {isKid ? c.kidLabel : c.label}
              </p>
              {!isKid && <p className="text-xs text-muted">{c.short}</p>}
            </li>
          ))}
        </ol>
      </section>

      {groups.map((g) => (
        <div key={g}>
          <SectionTitle>{GROUP_LABELS[g]}</SectionTitle>
          <div className="grid gap-3 sm:grid-cols-2">
            {sections
              .filter((s) => s.group === g)
              .map((s) => (
                <LinkCard key={s.href} href={s.href} title={isKid ? s.kidTitle : s.title} description={s.description} emoji={s.emoji} />
              ))}
          </div>
        </div>
      ))}

      <p className="mt-10 text-center text-xs text-muted">
        Prototype. Not therapy or crisis support. If you are in danger, contact local emergency services.
      </p>
    </Page>
  );
}
