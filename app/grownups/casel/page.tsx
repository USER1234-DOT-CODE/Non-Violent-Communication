import { Card, Page, PageHeader } from "@/components/ui";
import { CASEL_COMPETENCIES, CASEL_ROWS, LEVEL_LABEL, LEVEL_SYMBOL } from "./data";

export default function CaselPage() {
  return (
    <Page>
      <PageHeader
        title="CASEL alignment"
        emoji="🧭"
        back="/grownups"
        subtitle="How each kind of Heartwise activity connects to the five social and emotional learning competencies."
      />

      <Card className="mb-6 border-dashed text-sm">
        <p className="font-bold">This is our own mapping, not a CASEL endorsement.</p>
        <p className="mt-1 text-muted">
          CASEL, the Collaborative for Academic, Social, and Emotional Learning, has not reviewed or endorsed Heartwise. We
          made this table by reading each activity against the competency descriptions. Teachers and counselors should judge
          whether it fits their own context.
        </p>
      </Card>

      <section aria-labelledby="casel-table-heading">
        <h2 id="casel-table-heading" className="mb-3 text-lg font-extrabold">
          Activity types and competencies
        </h2>
        <p className="mb-3 text-sm text-muted">
          <span className="font-bold">● Primary</span> means the activity is built around that competency.{" "}
          <span className="font-bold">◐ Secondary</span> means it practices it along the way. <span className="font-bold">–</span>{" "}
          means it is not a focus.
        </p>

        <div className="overflow-x-auto rounded-2xl border border-line bg-surface" role="region" aria-label="CASEL mapping table" tabIndex={0}>
          <table className="w-full min-w-[46rem] border-collapse text-left text-sm">
            <caption className="sr-only">Heartwise activity types mapped to the five CASEL competencies</caption>
            <thead>
              <tr className="border-b border-line bg-surface-2">
                <th scope="col" className="p-3 font-extrabold">
                  Activity type
                </th>
                {CASEL_COMPETENCIES.map((c) => (
                  <th key={c.id} scope="col" className="p-3 text-center font-extrabold">
                    {c.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {CASEL_ROWS.map((row) => (
                <tr key={row.activity} className="border-b border-line last:border-b-0">
                  <th scope="row" className="p-3 align-top">
                    <span className="block font-bold">{row.activity}</span>
                    <span className="block text-xs text-muted">{row.example}</span>
                  </th>
                  {CASEL_COMPETENCIES.map((c) => {
                    const level = row.levels[c.id];
                    return (
                      <td key={c.id} className="p-3 text-center align-middle">
                        <span aria-hidden className="text-lg">
                          {LEVEL_SYMBOL[level]}
                        </span>
                        <span className="sr-only">{LEVEL_LABEL[level]}</span>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <Card className="mt-6">
        <h2 className="font-extrabold">The five competencies</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
          <li>Self-awareness: recognizing your feelings, values and strengths.</li>
          <li>Self-management: regulating emotions and reaching goals.</li>
          <li>Social awareness: understanding other people’s perspectives.</li>
          <li>Relationship skills: communicating clearly and working well with others.</li>
          <li>Responsible decision-making: making kind, safe and constructive choices.</li>
        </ul>
      </Card>
    </Page>
  );
}
