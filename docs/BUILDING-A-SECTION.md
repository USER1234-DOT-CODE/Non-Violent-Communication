# Building a section of Heartwise

Heartwise is a prototype app that teaches Nonviolent Communication (NVC) through many teaching styles, for kids and adults. It is a Next.js 16 (App Router) + TypeScript + Tailwind v4 app, and works on phones (web/PWA) and desktop.

**Prototype rule: wide breadth, little depth. At most 2 examples of each thing** (2 lessons, 2 games, 2 scenes…). Make each one complete and polished rather than adding more.

## Use what already exists (do not edit these shared files)

| File | What it gives you |
|---|---|
| `components/ui.tsx` | `Page`, `PageHeader`, `Card`, `Button` (variants primary/secondary/ghost/accent), `LinkCard`, `Pill`, `Feedback`, `ReadAloud`, `Steps`, `SectionTitle` |
| `components/coaching.tsx` | `CoachingPanel` (shows AI coaching on the 4 parts), `SafetyPanel` |
| `lib/nvc-data.ts` | `FEELING_GROUPS`, `NEED_GROUPS`, `FAUX_FEELINGS`, `COMPONENTS` (the four parts with labels/emoji), helpers `feelingById`, `needById`, `ALL_FEELINGS`, `ALL_NEEDS` |
| `lib/age-mode.tsx` | `useAgeMode()` → `{ ageMode: "kid"|"teen"|"adult" }`, `pickByAge(mode, {kid, adult, teen?})` |
| `lib/progress.ts` | `useProgress()` → `{ isDone(id), markComplete(id, score?) }`; `useLocalState(key, initial)` for on-device saving |
| `lib/speech.ts` | `speak(text)`, `stopSpeaking()`, `canSpeak()` (browser read-aloud) |
| `lib/ai/schemas.ts` | Types for AI calls: `ApiResult<T>`, `Coaching`, `PracticeReply`, `FeedbackResult` |
| `lib/ai/personas.ts` | `PERSONAS`, `personaById` for the AI practice partner |
| `POST /api/feedback` | `{prompt, attempt, ageMode}` → `ApiResult<FeedbackResult>` (coaching on a rewritten sentence) |
| `POST /api/practice` | `{personaId, ageMode, history}` → `ApiResult<PracticeReply>` (role-play reply + coaching) |

If an `ApiResult` comes back `{ ok:false, error:"safety", safety }`, render `<SafetyPanel safety={safety} />` and stop that activity.

If you truly need something shared that is missing, write it inside your own folder and mention it in your final report.

## Rules

- **Only create or edit files inside the folders you were assigned.** Other agents are working in the same checkout at the same time.
- Pages using hooks or state need `"use client"` at the top. Route files are `app/<section>/page.tsx` and `app/<section>/<sub>/page.tsx`.
- Put content (lesson text, game items, scene data) in a typed data file in your section (for example `app/games/data.ts`), separate from UI, so non-coders can edit it later.
- Style only with Tailwind classes using the theme tokens: `bg-background bg-surface bg-surface-2 text-ink text-muted border-line bg-primary text-primary bg-primary-soft text-primary-ink bg-accent text-accent bg-accent-soft bg-good-soft text-good bg-warn-soft text-warn`. Don't hard-code colors (exception: the `color` field in `FEELING_GROUPS`).
- Mobile first: everything must work at 375px wide, with tap targets at least 44px. The bottom nav covers the last ~80px on mobile, and `Page` already pads for it.
- Respect age mode: in `kid` mode use simpler words (`pickByAge`), add `ReadAloud` buttons next to instructions, and use emoji/pictures.
- Accessibility: real `<button>`s, labels on inputs, don't rely on color alone, and `aria-live`/`role="status"` for feedback.
- Write all content yourself in plain, warm language. Do not quote Marshall Rosenberg's book. Say "Nonviolent Communication" or "NVC" sparingly.
- Call `markComplete("<section>/<activity-id>")` when someone finishes an activity.
- No new npm packages.

## Checking your work

Run `npx tsc --noEmit` and `npx eslint app/<your-section>` and fix every error in **your** files. Errors in other folders belong to other agents, so ignore them. Do **not** run `next build` or `next dev`, because the orchestrator does that.
