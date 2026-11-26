/**
 * Plain-language copy for the Privacy & about page. Edit the words here, not in page.tsx.
 * Every claim here must match the code: lib/*.ts (on-device keys), lib/ai/* and app/api/* (AI calls),
 * lib/settings.tsx (accessibility settings).
 */

export const KID_INTRO = "This app keeps your stuff on this device. Ask a grown-up if you have questions.";

export type Item = { label: string; detail: string };

/** Everything the app saves. Each piece lives only in this browser's local storage. */
export const STORED_ON_DEVICE: Item[] = [
  { label: "Progress", detail: "Which activities you finished, and your best scores." },
  { label: "Practice days", detail: "The days you practiced, for the weekly rhythm on the home screen." },
  { label: "Quick review cards", detail: "How well you remember each card, so it knows when to bring it back." },
  { label: "Journal, missions, and story reflections", detail: "Anything you write in Reflect & listen, your real-life mission plans, and your story “Your turn” answers." },
  { label: "Feelings check-ins", detail: "The feelings, needs, and optional notes from your last check-ins." },
  { label: "Talk prep cards", detail: "Your last three “Get ready for a hard talk” cards." },
  { label: "Reference favorites", detail: "Feelings and needs you starred, and the ones you looked up recently." },
  { label: "Profile", detail: "Your name, goals, and practice time, if you fill them in." },
  { label: "Settings", detail: "Text size, contrast, motion, spacing, read-aloud, and sounds." },
  { label: "Age mode", detail: "Kid, teen, or adult. It changes the words and what you see." },
];

export const AI_FACTS: string[] = [
  "Only the text you type in the practice partner, drills, and “Help me say it” is sent. It goes to this app’s own server, and then to the AI provider, Anthropic, to write a reply or coaching.",
  "The app does not save those messages. Nothing you type to the AI is stored in this app.",
  "The AI can make mistakes. Its suggestions are one way to say something, not the right way. You decide what to say.",
  "Before any AI call, your text is checked for signs of danger. If it looks serious, the AI is skipped and crisis resources are shown instead.",
  "Kid mode has no open AI chat. The practice partner is for teens and adults only.",
  "Without an AI key (demo mode), no AI provider is contacted. Replies come from built-in examples.",
];

export const ACCESSIBILITY: Item[] = [
  { label: "Text size", detail: "Medium, large, or extra large, in Settings." },
  { label: "High contrast", detail: "A stronger color contrast option, in Settings." },
  { label: "Reduced motion", detail: "Turns off most animation. It can follow your device setting." },
  { label: "Readable spacing", detail: "Extra space between letters, words, and lines." },
  { label: "Read aloud", detail: "A speaker button next to instructions, and an option to read them automatically." },
  { label: "Keyboard and screen readers", detail: "Real buttons and labels, with a visible focus ring." },
];

export const ACCESSIBILITY_TARGET =
  "We aim for WCAG 2.2 Level AA. This is a prototype, so some parts may not meet it yet.";

export const ACCESSIBILITY_REPORT =
  "If something is hard to see, hear, or use, please tell us. Use the feedback route of whoever shared this prototype with you.";
