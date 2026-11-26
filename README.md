# Heartwise (working title): learn Nonviolent Communication

A prototype app that teaches the four parts of Nonviolent Communication (observations, feelings, needs, requests) through many teaching styles, for kids and adults. It runs in any web browser and on phones. On a phone, use "Add to Home Screen" and it opens like an app.

> **Prototype:** wide and shallow on purpose, with about two examples of each kind of activity. It isn't therapy or crisis support.

## What's inside

| Section | Teaching style | Where |
|---|---|---|
| Lessons | Step-by-step: notice → understand → practice → apply | `app/learn` |
| Story scenes | Branching "choose what to say" comics | `app/stories` |
| Sorting games | Swipe/tap: observation or judgment? feeling or thought? | `app/games` |
| Kids corner | Picture-first, read-aloud activities with Pip the Owl | `app/kids` |
| Translation drills | Rewrite blaming words, get AI coaching | `app/drills` |
| AI practice partner | Role-play a real conversation with coaching (teens & adults) | `app/practice` |
| Reflect & listen | Journal, real-life missions, guided audio | `app/reflect` |
| Feelings & needs | Pocket reference, search, faux-feelings decoder | `app/reference` |
| In-the-moment tools | "I'm upset right now" and "Help me say it" | `app/tools` |
| Parents & teachers | Lesson plans, family activities, progress, licensing | `app/grownups` |

Shared pieces: `lib/nvc-data.ts` (feelings and needs lists), `components/ui.tsx` (buttons and cards), `lib/ai/` (the AI coach). Writing content? Each section keeps its words in a `data.ts` file you can edit without touching the code.

## What's new in v2 (research-driven)

Version 2 is based on research into what makes learning apps work for both kids and adults. The full report is in [reports/Learning app success qualities.md](reports/Learning%20app%20success%20qualities.md).

| Research finding | What v2 does |
|---|---|
| People should get value before any sign-up; a short setup quiz roughly doubles starts | 1-minute setup at `/welcome` with a first practice. No account, ever. |
| One clear "what next" beats a menu | A **Today** home with one Continue button and a short plan, plus a **Learning path** (`/path`). Nothing is locked. |
| Streaks bring people back but cause guilt | A gentle **weekly rhythm** ("3 of 5 days"). Rest days are normal; nothing is lost. It can be turned off. |
| Recall spread over days is the best-supported learning method | **Quick review** cards (`/review`) that come back just before you'd forget. Lessons ask "What do you think?" before explaining. |
| AI tutors help when they give hints, and hurt when they give answers | The practice partner has a **nudge** button (a question, not a script), a goal and checklist, a turn limit, and an end-of-session review. Example rewrites stay hidden until asked. |
| Specific feedback and a second try build skill | Drills have a 3-step hint ladder and a **try-twice** flow that shows what improved. |
| Linking feelings to needs is rare and valuable | A 1-minute **feelings check-in** (`/checkin`) on an energy × pleasantness grid, then a need. Hard feelings are welcome. |
| Help must be one tap away in a hard moment | A **Help now** button on every screen: pick how you feel and get one breath and one sentence. Includes "I don't feel safe" and before/after-a-hard-talk tools. |
| "When X, I will Y" plans roughly double follow-through | Real-life missions start with a **When…, I will…** plan, then ask "How did it go?" on a later day. |
| Active co-play with a parent helps kids learn | **Do it together** (`/kids/together`): kid and grown-up take turns with different jobs. |
| Kids' apps need grown-up boundaries | A **parental gate** (a times-table question) before leaving kid mode, settings, and grown-up pages. Praise is for effort; no collectible rewards. |
| Accessibility is a floor, not an extra | **Settings**: text size, high contrast, reduced motion, reading spacing, auto read-aloud, sounds. Bigger tap targets for kids. Works **offline**. |
| Schools buy fit, privacy, and evidence | Classroom **Present mode**, a **CASEL** alignment table, a **pilot plan**, teen-privacy guidance, and a clearer licensing page. |
| Trust needs plain answers | **Privacy & about** (`/about`): what's stored, how the AI works, and credits to Marshall Rosenberg and CNVC (not affiliated). |

## Run it on your computer

1. Install **Node.js** (the "LTS" version) from nodejs.org.
2. Open a terminal in this folder and run:
   ```
   npm install
   npm run dev
   ```
3. Open http://localhost:3000 in your browser.
   To try it on your phone, connect it to the same Wi-Fi and open the "Network" address that `npm run dev` prints.

## Turn on the real AI coach

Without a key the app uses a simple offline "demo coach", so everything still works.

1. Create an API key at https://platform.claude.com/.
2. Copy `.env.example` to a new file named `.env.local` and paste your key after `ANTHROPIC_API_KEY=`.
3. Restart `npm run dev`.

The key stays on the server and is never sent to people's browsers. `.env.local` is ignored by git, so it won't be committed.
The default model is `claude-opus-5-5`. To lower costs, set `NVC_MODEL=claude-haiku-5-5` in `.env.local`.

## Safety and privacy built in

- Progress, journal entries and missions are stored only on the device. There are no accounts and no tracking.
- The AI practice partner is off for kid mode, and conversations aren't saved.
- Before any AI call, messages are screened for signs of crisis or abuse, and the AI flags them as a second check. If either trips, role-play stops and support resources appear.

## Putting it online for testers

The site is hosted on Vercel (made by the creators of Next.js).

**Publish an update** (after changing anything), from this folder:

```
npx vercel deploy --prod
```

**Settings for the test version** (Vercel → your project → Settings → Environment Variables, then redeploy):

| Name | What it does |
|---|---|
| `ANTHROPIC_API_KEY` | Turns on the real AI coach. Without it, the site uses the free offline demo coach. **Set a monthly spend limit in your Anthropic console first**, because anyone with the link can use it. |
| `NVC_MODEL` | Optional. `claude-haiku-5-5` is much cheaper than the default `claude-opus-5-5`. |
| `AI_REQUESTS_PER_10_MIN` | Optional. AI requests allowed per visitor every 10 minutes (default 40). |
| `NEXT_PUBLIC_FEEDBACK_URL` | Optional. A link to your own feedback form (for example a Google Form). It shows up on the Feedback page. |

**Built-in tester features:** a dismissible "Test version" strip, a `/feedback` page where testers can copy or share their answers with you, and search engines are asked not to list the site (`app/robots.ts`; remove that when you launch).
