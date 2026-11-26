# Building a section of Heartwise (v2)

Heartwise is a prototype app that teaches Nonviolent Communication (NVC) through many teaching styles, for kids and adults. It is a Next.js 16 (App Router) + TypeScript + Tailwind v4 app, and works on phones (web/PWA) and desktop.

**Prototype rule: wide breadth, little depth. At most 2 examples of each thing** (2 lessons, 2 games, 2 scenes…), unless your brief says otherwise. Make each one complete and polished rather than adding more.

## v2 design principles (from our research, `reports/Learning app success qualities.md`)

1. **Retrieval first.** Ask the learner to produce or choose the answer *before* showing a model answer. Show the example only on request or after an attempt.
2. **Specific feedback on their own words.** "'Lazy' is a judgment; what did you see?" beats "Good job!".
3. **Forgiveness, not pressure.** No streak-loss, no guilt copy, no "you missed a day". Rest days are normal. Hard feelings are welcome and never penalized.
4. **Praise effort and strategy, not ability.** Use `<Celebration>` (it already does this). **No tangible rewards for kids** (no coins, stickers to collect, shops, loot).
5. **Short sessions.** Each activity should be finishable in 1–5 minutes.
6. **Kids: audio-first, big targets, no dragging.** `ReadAloud` next to every instruction; primary buttons at least 48px tall; every drag has a tap alternative. Gentle "try again" on wrong answers, never a buzzer or shame.
7. **Grown-up boundaries in kid mode.** Links from kid-facing screens to grown-up areas (settings, grown-ups, about, outside links) use `<GatedLink>`.
8. **Teens are not kids.** No mascots or "superstar" language in teen/adult mode. Be direct and respectful.
9. **AI is a coach, not a ghost-writer.** Hints before answers; always disclose it's AI.
10. **Accessibility floor.** Real buttons, labels, visible focus, never color alone, `role="status"`/`aria-live` for feedback, works at 375px wide and at 125% text size.

## Use what already exists (do not edit these shared files)

| File | What it gives you |
|---|---|
| `components/ui.tsx` | `Page`, `PageHeader`, `Card`, `Button` (variants primary/secondary/ghost/accent; accepts `ref`), `LinkCard`, `Pill`, `Feedback`, `ReadAloud`, `Steps`, `SectionTitle` |
| `components/celebrate.tsx` | `<Celebration show title? message? emoji? onClose nextHref? nextLabel? />` finish screen (effort praise, chime, respects reduced motion). `effortPraise(ageMode)` for inline praise. |
| `components/parent-gate.tsx` | `<ParentGate open onPass onCancel reason? />` and `<GatedLink href className? reason?>` (gates only in kid mode) |
| `components/coaching.tsx` | `CoachingPanel` (AI coaching on the 4 parts; hides the example until asked), `SafetyPanel` |
| `lib/nvc-data.ts` | `FEELING_GROUPS`, `NEED_GROUPS`, `FAUX_FEELINGS`, `COMPONENTS` (the four parts), `feelingById`, `needById`, `ALL_FEELINGS`, `ALL_NEEDS` |
| `lib/age-mode.tsx` | `useAgeMode()` → `{ ageMode: "kid"|"teen"|"adult", setAgeMode }`, `pickByAge(mode, {kid, adult, teen?})` |
| `lib/progress.ts` | `useProgress()` → `{ progress, isDone(id), markComplete(id, score?) }`; `useLocalState(key, initial)` → `[value, save]` for on-device saving. `markComplete` also logs a practice day. |
| `lib/habits.ts` | `useHabits()` → `{ week (Mon→Sun: {key,label,done,isToday,isFuture}), daysThisWeek, practicedToday, todayCount, totalDays, points }`, `dateKey()`, `addDays()` |
| `lib/profile.ts` | `useProfile()` → `{ profile: {onboarded, name, goals, minutes, daysPerWeek}, updateProfile(patch) }`, `GOALS` |
| `lib/settings.tsx` | `useSettings()` → `{ settings: {textSize, contrast, motion, readable, autoRead, sounds, showRhythm}, updateSettings(patch), resetSettings }`, `prefersReducedMotion()` |
| `lib/review.ts` | Spaced review scheduler: `useReview()` → `{ states, stateOf(id), isDue(id), dueIds(ids), grade(id, correct) }` |
| `lib/path.ts` | Learning path: `PATH_UNITS`, `unitsFor(ageMode)`, `nextStep(ageMode, isDone)`, `unitProgress(unit, isDone)` |
| `lib/sound.ts` | `playChime()` (respects the sounds setting) |
| `lib/speech.ts` | `speak(text)`, `stopSpeaking()`, `canSpeak()` |
| `lib/site.ts` | `APP_NAME`, `SECTIONS` |
| `lib/ai/schemas.ts` | `ApiResult<T>`, `Coaching`, `PracticeReply`, `FeedbackResult`, `SafetyNotice` |
| `POST /api/feedback` | `{prompt, attempt, ageMode}` → `ApiResult<FeedbackResult>` |
| `POST /api/practice` | `{personaId, ageMode, history}` → `ApiResult<PracticeReply>` |

If an `ApiResult` comes back `{ ok:false, error:"safety", safety }`, render `<SafetyPanel safety={safety} />` and stop that activity.

If you truly need something shared that is missing, write it inside your own folder and mention it in your final report.

## Rules

- **Only create or edit files inside the folders/files you were assigned.** Other agents are working in the same checkout at the same time.
- Keep existing activity ids and routes working (other screens and `lib/path.ts` link to them).
- Pages using hooks or state need `"use client"` at the top. With Next 16 `cacheComponents`, read route params with `useParams()` in a client component.
- Put content in a typed data file in your section (for example `app/games/data.ts`), separate from UI, so non-coders can edit it later.
- Style only with Tailwind classes using the theme tokens: `bg-background bg-surface bg-surface-2 text-ink text-muted border-line bg-primary text-primary bg-primary-soft text-primary-ink bg-accent text-accent bg-accent-soft bg-good-soft text-good bg-warn-soft text-warn`. Don't hard-code colors (exception: the `color` field in `FEELING_GROUPS`).
- Mobile first: works at 375px wide, tap targets at least 44px (48px for kids). The bottom nav covers the last ~80px on mobile, and `Page` already pads for it.
- In kid mode: simpler words (`pickByAge`), `ReadAloud` next to instructions, emoji/pictures. If `settings.autoRead` is on, read the main instruction aloud when a kid screen opens.
- Write all content yourself in plain, warm language. Do not quote Marshall Rosenberg's book. Say "Nonviolent Communication" or "NVC" sparingly.
- Call `markComplete("<section>/<activity-id>")` when someone finishes an activity, then show `<Celebration>`.
- No new npm packages. No analytics, ads, trackers, or outside requests (except the app's own `/api/*`).

## Checking your work

Run `npx tsc --noEmit` and `npx eslint <your folders>` and fix every error in **your** files. Errors in other folders belong to other agents, so ignore them. Do **not** run `next build` or `next dev`, because the orchestrator does that.
