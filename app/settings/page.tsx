"use client";

import Link from "next/link";
import { useId, useState, type ReactNode } from "react";
import { Card, Page, PageHeader } from "@/components/ui";
import { GOALS, useProfile, type Goal } from "@/lib/profile";
import { useSettings, type Settings } from "@/lib/settings";
import { useAgeMode, type AgeMode } from "@/lib/age-mode";
import {
  AGE_MODES,
  DAYS_OPTIONS,
  ERASE_WARNING,
  MINUTES_OPTIONS,
  MOTION_OPTIONS,
  PREVIEW_SENTENCE,
  RHYTHM_NOTE,
  TEXT_SIZES,
} from "./data";

/* ---------- small accessible controls ---------- */

/** A whole-row on/off switch. The button is the tap target (min 44px tall). */
function Switch({
  label,
  description,
  checked,
  onToggle,
}: {
  label: string;
  description?: string;
  checked: boolean;
  onToggle: () => void;
}) {
  const id = useId();
  return (
    <div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-describedby={description ? `${id}-desc` : undefined}
        onClick={onToggle}
        className="flex min-h-11 w-full items-center justify-between gap-4 rounded-xl py-2 text-left"
      >
        <span className="font-bold">{label}</span>
        <span
          aria-hidden
          className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition ${checked ? "bg-primary" : "bg-line"}`}
        >
          <span
            className={`inline-block h-5 w-5 rounded-full bg-surface shadow transition ${checked ? "translate-x-6" : "translate-x-1"}`}
          />
        </span>
      </button>
      {description && (
        <p id={`${id}-desc`} className="-mt-1 pb-1 text-sm text-muted">
          {description}
        </p>
      )}
    </div>
  );
}

/** Real radio or checkbox inputs, drawn as chips. Visible focus ring on the chip. */
function Choice({
  type,
  name,
  label,
  checked,
  onChange,
}: {
  type: "radio" | "checkbox";
  name: string;
  label: string;
  checked: boolean;
  onChange: () => void;
}) {
  const id = useId();
  return (
    <div className="flex-1">
      <input id={id} type={type} name={name} checked={checked} onChange={onChange} className="peer sr-only" />
      <label
        htmlFor={id}
        className="flex min-h-11 cursor-pointer items-center justify-center rounded-xl border border-line bg-surface px-3 py-2 text-center font-bold hover:bg-surface-2 peer-checked:border-primary peer-checked:bg-primary-soft peer-checked:text-primary peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-solid peer-focus-visible:outline-accent"
      >
        {label}
      </label>
    </div>
  );
}

function ChoiceGroup<T extends string | number>({
  legend,
  name,
  options,
  value,
  onChange,
}: {
  legend: string;
  name: string;
  options: { value: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <fieldset className="min-w-0">
      <legend className="mb-2 font-bold">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <Choice
            key={String(o.value)}
            type="radio"
            name={name}
            label={o.label}
            checked={value === o.value}
            onChange={() => onChange(o.value)}
          />
        ))}
      </div>
    </fieldset>
  );
}

function Section({ id, title, intro, children }: { id: string; title: string; intro?: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="mt-6">
      <Card>
        <h2 id={id} className="text-lg font-extrabold">
          {title}
        </h2>
        {intro && <p className="mt-1 text-sm text-muted">{intro}</p>}
        <div className="mt-4 space-y-5">{children}</div>
      </Card>
    </section>
  );
}

/* ---------- page ---------- */

export default function SettingsPage() {
  const { settings, updateSettings, resetSettings } = useSettings();
  const { profile, updateProfile } = useProfile();
  const { ageMode, setAgeMode } = useAgeMode();
  const [confirmingErase, setConfirmingErase] = useState(false);
  const [resetDone, setResetDone] = useState(false);
  const nicknameId = useId();
  const ageSelectId = useId();

  const set = <K extends keyof Settings>(key: K, value: Settings[K]) => updateSettings({ [key]: value } as Partial<Settings>);

  const toggleGoal = (g: Goal) => {
    const goals = profile.goals.includes(g) ? profile.goals.filter((x) => x !== g) : [...profile.goals, g];
    updateProfile({ goals });
  };

  const eraseEverything = () => {
    try {
      const keys: string[] = [];
      for (let i = 0; i < window.localStorage.length; i++) {
        const key = window.localStorage.key(i);
        if (key && key.startsWith("nvc.")) keys.push(key);
      }
      keys.forEach((key) => window.localStorage.removeItem(key));
    } catch {
      // Storage may be blocked. Leaving the app below still clears what the browser allows.
    }
    // Deliberate full reload (not a client route change) so every in-memory store starts clean.
    // eslint-disable-next-line @next/next/no-location-assign-relative-destination
    window.location.assign("/");
  };

  return (
    <Page>
      <PageHeader title="Settings" subtitle="Everything here is saved only in this browser." />

      {/* 1. Comfort & reading */}
      <Section id="comfort-title" title="Comfort & reading" intro="Changes apply right away.">
        <ChoiceGroup<Settings["textSize"]>
          legend="Text size"
          name="textSize"
          options={TEXT_SIZES}
          value={settings.textSize}
          onChange={(v) => set("textSize", v)}
        />

        <Switch
          label="High contrast"
          description="Stronger black and white edges and clearer colors."
          checked={settings.contrast === "high"}
          onToggle={() => set("contrast", settings.contrast === "high" ? "normal" : "high")}
        />

        <ChoiceGroup<Settings["motion"]>
          legend="Reduce motion"
          name="motion"
          options={MOTION_OPTIONS}
          value={settings.motion}
          onChange={(v) => set("motion", v)}
        />

        <Switch
          label="Easier reading spacing"
          description="Adds a little extra space between letters, words and lines."
          checked={settings.readable}
          onToggle={() => set("readable", !settings.readable)}
        />

        <Switch
          label="Read instructions aloud automatically"
          description="Where a screen supports it, the main instruction is read when it opens."
          checked={settings.autoRead}
          onToggle={() => set("autoRead", !settings.autoRead)}
        />

        <Switch
          label="Sounds"
          description="A small chime when something is celebrated."
          checked={settings.sounds}
          onToggle={() => set("sounds", !settings.sounds)}
        />

        <div>
          <p className="mb-1 text-sm font-bold text-muted">Preview</p>
          <p className="rounded-xl bg-surface-2 p-4 leading-relaxed text-ink" aria-live="polite">
            {PREVIEW_SENTENCE}
          </p>
        </div>
      </Section>

      {/* 2. Practice rhythm */}
      <Section id="rhythm-title" title="Practice rhythm" intro="Set your pace. Rest days are normal.">
        <div>
          <Switch
            label="Show weekly rhythm on Today"
            checked={settings.showRhythm}
            onToggle={() => set("showRhythm", !settings.showRhythm)}
          />
          <p className="pb-1 text-sm text-muted">{RHYTHM_NOTE}</p>
        </div>

        <ChoiceGroup<3 | 5 | 7>
          legend="Practice days per week"
          name="daysPerWeek"
          options={DAYS_OPTIONS}
          value={profile.daysPerWeek}
          onChange={(v) => updateProfile({ daysPerWeek: v })}
        />

        <ChoiceGroup<3 | 5 | 10>
          legend="Minutes per session"
          name="minutes"
          options={MINUTES_OPTIONS}
          value={profile.minutes}
          onChange={(v) => updateProfile({ minutes: v })}
        />

        <fieldset className="min-w-0">
          <legend className="mb-2 font-bold">What do you want to practice for? (choose any)</legend>
          <div className="flex flex-wrap gap-2">
            {GOALS.map((g) => (
              <Choice
                key={g.id}
                type="checkbox"
                name="goals"
                label={`${g.emoji} ${g.label}`}
                checked={profile.goals.includes(g.id)}
                onChange={() => toggleGoal(g.id)}
              />
            ))}
          </div>
        </fieldset>

        <div>
          <label htmlFor={nicknameId} className="mb-2 block font-bold">
            Nickname <span className="font-normal text-muted">(optional)</span>
          </label>
          <input
            id={nicknameId}
            type="text"
            value={profile.name}
            maxLength={24}
            autoComplete="nickname"
            onChange={(e) => updateProfile({ name: e.target.value })}
            className="min-h-11 w-full rounded-xl border border-line bg-background px-3 py-2"
          />
          <p className="mt-1 text-sm text-muted">Used only on screen to greet you.</p>
        </div>
      </Section>

      {/* 3. Who's using this */}
      <Section id="who-title" title="Who's using this">
        <div>
          <label htmlFor={ageSelectId} className="mb-2 block font-bold">
            Age mode
          </label>
          <select
            id={ageSelectId}
            value={ageMode}
            onChange={(e) => setAgeMode(e.target.value as AgeMode)}
            className="min-h-11 w-full rounded-xl border border-line bg-background px-3 py-2"
          >
            {AGE_MODES.map((m) => (
              <option key={m.value} value={m.value}>
                {m.label}
              </option>
            ))}
          </select>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            {AGE_MODES.map((m) => (
              <li key={m.value} className={m.value === ageMode ? "font-bold text-ink" : undefined}>
                <span className="font-bold text-ink">{m.label.split(" (")[0]}:</span> {m.help}
              </li>
            ))}
          </ul>
        </div>

        <p>
          <Link href="/welcome" className="inline-flex min-h-11 items-center font-bold text-primary underline underline-offset-4">
            Run setup again
          </Link>
        </p>
      </Section>

      {/* 4. Your data */}
      <Section id="data-title" title="Your data">
        <p>Everything is stored only in this browser. Nothing is sent to an account or a server, and there is no sign-in.</p>
        <p className="text-sm text-muted">
          <Link href="/about" className="inline-flex min-h-11 items-center font-bold text-primary underline underline-offset-4">
            Read the privacy details
          </Link>
        </p>

        {!confirmingErase ? (
          <button
            type="button"
            onClick={() => setConfirmingErase(true)}
            className="inline-flex min-h-11 items-center justify-center rounded-xl border border-warn px-4 py-2 font-bold text-warn hover:bg-warn-soft"
          >
            Erase everything on this device
          </button>
        ) : (
          <div role="alertdialog" aria-labelledby="erase-title" aria-describedby="erase-desc" className="rounded-xl border border-warn bg-warn-soft p-4">
            <p id="erase-title" className="font-extrabold text-warn">
              Erase everything on this device?
            </p>
            <p id="erase-desc" className="mt-1 text-sm">
              {ERASE_WARNING}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={eraseEverything}
                className="inline-flex min-h-11 items-center justify-center rounded-xl bg-warn px-4 py-2 font-bold text-background hover:opacity-90"
              >
                Yes, erase
              </button>
              <button
                type="button"
                onClick={() => setConfirmingErase(false)}
                className="inline-flex min-h-11 items-center justify-center rounded-xl border border-line bg-surface px-4 py-2 font-bold text-ink hover:bg-surface-2"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </Section>

      {/* 5. Reset comfort settings */}
      <Section id="reset-title" title="Reset comfort settings">
        <p className="text-sm text-muted">Puts text size, contrast, motion, spacing, read-aloud and sounds back to their normal values. Your practice is not changed.</p>
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => {
              resetSettings();
              setResetDone(true);
            }}
            className="inline-flex min-h-11 items-center justify-center rounded-xl border border-line bg-surface px-4 py-2 font-bold text-ink hover:bg-surface-2"
          >
            Reset comfort settings
          </button>
          <p role="status" className="text-sm font-bold text-good">
            {resetDone ? "Comfort settings are back to normal." : ""}
          </p>
        </div>
      </Section>
    </Page>
  );
}
