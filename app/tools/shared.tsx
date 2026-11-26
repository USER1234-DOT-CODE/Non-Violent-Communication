"use client";

import { useEffect, type ReactNode } from "react";
import { useSettings } from "@/lib/settings";
import { canSpeak, speak } from "@/lib/speech";
import { ReadAloud } from "@/components/ui";

/** A labelled short textarea with an example placeholder. */
export function TextField({
  id,
  label,
  prompt,
  placeholder,
  value,
  onChange,
  rows = 3,
  readText,
}: {
  id: string;
  label: string;
  prompt?: string;
  placeholder?: string;
  value: string;
  onChange: (v: string) => void;
  rows?: number;
  /** Kid mode: text for the speaker button next to the label. */
  readText?: string;
}) {
  return (
    <div className="grid gap-1.5">
      <div className="flex items-start justify-between gap-2">
        <label htmlFor={id} className="font-bold">
          {label}
        </label>
        {readText && <ReadAloud text={readText} />}
      </div>
      {prompt && <p className="text-sm text-muted">{prompt}</p>}
      <textarea
        id={id}
        rows={rows}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-xl border border-line bg-surface p-3 text-base text-ink placeholder:text-muted focus:border-primary focus:outline-none"
      />
    </div>
  );
}

/** Kid mode: read the main instruction aloud when the screen opens, if the setting is on. */
export function useAutoRead(enabled: boolean, text: string) {
  const { settings } = useSettings();
  useEffect(() => {
    if (enabled && settings.autoRead && canSpeak()) speak(text);
    // Only on open (or when the mode changes); do not re-read on every keystroke.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled, settings.autoRead]);
}

/** A small section heading used on the tool pages. */
export function Question({ children }: { children: ReactNode }) {
  return <h2 className="text-lg font-extrabold leading-snug">{children}</h2>;
}
