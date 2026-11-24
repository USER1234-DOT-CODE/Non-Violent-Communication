"use client";

import { useState, type FormEvent } from "react";
import { Button, Card, Feedback, Page, PageHeader, Pill } from "@/components/ui";
import { LICENSE_TIERS, PRIVACY_COMMITMENTS } from "../data";

const inputClass =
  "mt-1 min-h-11 w-full rounded-xl border border-line bg-surface px-3 py-2 text-ink placeholder:text-muted focus:border-primary focus:outline-none";

export default function LicensingPage() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    // Prototype only: the form deliberately sends nothing anywhere.
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <Page>
      <PageHeader
        title="Bring Heartwise to your school or organization"
        emoji="🏫"
        back="/grownups"
        subtitle="Choose the license that fits who you are supporting. Contact us for pricing."
      />

      <section aria-labelledby="tiers-heading" className="space-y-4">
        <h2 id="tiers-heading" className="text-lg font-extrabold">
          License tiers
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {LICENSE_TIERS.map((t) => (
            <Card key={t.id} className="flex flex-col">
              <h3 className="flex items-center gap-2 text-lg font-extrabold">
                <span aria-hidden>{t.emoji}</span>
                {t.name}
              </h3>
              <p className="mt-1 text-sm text-muted">{t.forWho}</p>
              <p className="mt-3 text-sm font-bold">Included</p>
              <ul className="mt-1 list-disc space-y-1 pl-5 text-sm">
                {t.included.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
              <div className="mt-auto pt-4">
                <Pill tone="primary">Contact us for pricing</Pill>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <section aria-labelledby="privacy-heading" className="mt-10">
        <h2 id="privacy-heading" className="mb-3 text-lg font-extrabold">
          Our privacy and safety commitments
        </h2>
        <Card>
          <ul className="list-disc space-y-2 pl-5">
            {PRIVACY_COMMITMENTS.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </Card>
      </section>

      <section aria-labelledby="inquiry-heading" className="mt-10">
        <h2 id="inquiry-heading" className="mb-1 text-lg font-extrabold">
          Tell us about your needs
        </h2>
        <p className="mb-3 rounded-xl bg-warn-soft p-3 text-sm font-bold">
          Prototype placeholder: this form does not send anything yet.
        </p>

        <Card>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="inq-name" className="block font-bold">
                Name
              </label>
              <input id="inq-name" name="name" type="text" required autoComplete="name" className={inputClass} />
            </div>
            <div>
              <label htmlFor="inq-org" className="block font-bold">
                Organization
              </label>
              <input id="inq-org" name="organization" type="text" className={inputClass} />
            </div>
            <div>
              <label htmlFor="inq-role" className="block font-bold">
                Your role
              </label>
              <input id="inq-role" name="role" type="text" placeholder="For example: teacher, parent, counselor" className={inputClass} />
            </div>
            <div>
              <label htmlFor="inq-size" className="block font-bold">
                Group size
              </label>
              <input id="inq-size" name="size" type="text" placeholder="For example: 25 students, 3 staff" className={inputClass} />
            </div>
            <div>
              <label htmlFor="inq-message" className="block font-bold">
                Message
              </label>
              <textarea id="inq-message" name="message" rows={4} className={inputClass} />
            </div>
            <Button type="submit">Send inquiry</Button>
          </form>

          <div aria-live="polite" role="status">
            {submitted && (
              <Feedback tone="primary" title="Thanks! This is a prototype, so nothing was sent.">
                Nothing was sent anywhere. This form is here to show the layout only.
              </Feedback>
            )}
          </div>
        </Card>
      </section>
    </Page>
  );
}
