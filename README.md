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

## Putting it online

The easiest host is Vercel (made by the creators of Next.js). Import this GitHub repo at vercel.com, add `ANTHROPIC_API_KEY` under Project → Settings → Environment Variables, and deploy.
