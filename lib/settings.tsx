"use client";

import { useEffect } from "react";
import { readJSON, useStored, writeJSON } from "./local-store";

/**
 * Comfort & accessibility settings, saved on this device.
 * <SettingsApplier/> (mounted in the root layout) mirrors them onto <html> data attributes,
 * and app/globals.css adapts: data-text, data-contrast, data-motion, data-readable.
 */
export type Settings = {
  textSize: "md" | "lg" | "xl";
  contrast: "normal" | "high";
  /** "system" follows the device's reduce-motion setting. */
  motion: "system" | "reduce";
  /** Extra letter/word/line spacing. A comfort preference (research shows no special "dyslexia font" beats this). */
  readable: boolean;
  /** Read instructions aloud automatically where a screen supports it. */
  autoRead: boolean;
  /** Small celebration chimes. */
  sounds: boolean;
  /** Show the weekly practice rhythm on the home screen. Some people find trackers stressful. */
  showRhythm: boolean;
};

const KEY = "nvc.settings";
export const DEFAULT_SETTINGS: Settings = {
  textSize: "md",
  contrast: "normal",
  motion: "system",
  readable: false,
  autoRead: false,
  sounds: true,
  showRhythm: true,
};

export function getSettings(): Settings {
  return { ...DEFAULT_SETTINGS, ...readJSON<Partial<Settings>>(KEY, DEFAULT_SETTINGS) };
}

/** const { settings, updateSettings } = useSettings(); updateSettings({ textSize: "lg" }) */
export function useSettings() {
  const stored = useStored<Partial<Settings>>(KEY, DEFAULT_SETTINGS);
  const settings: Settings = { ...DEFAULT_SETTINGS, ...stored };
  const updateSettings = (patch: Partial<Settings>) => writeJSON(KEY, { ...getSettings(), ...patch });
  const resetSettings = () => writeJSON(KEY, DEFAULT_SETTINGS);
  return { settings, updateSettings, resetSettings };
}

/** True when animations should be skipped (user setting or device setting). */
export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return true;
  return getSettings().motion === "reduce" || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function SettingsApplier() {
  const { settings } = useSettings();
  useEffect(() => {
    const d = document.documentElement.dataset;
    d.text = settings.textSize;
    d.contrast = settings.contrast;
    d.motion = settings.motion;
    d.readable = settings.readable ? "on" : "off";
  }, [settings.textSize, settings.contrast, settings.motion, settings.readable]);
  return null;
}
