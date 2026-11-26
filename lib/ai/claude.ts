import "server-only";
import Anthropic from "@anthropic-ai/sdk";
import { betaZodOutputFormat } from "@anthropic-ai/sdk/helpers/beta/zod";
import type { z } from "zod";

/**
 * Server-only Claude wrapper. The API key never reaches the browser.
 * Set ANTHROPIC_API_KEY in .env.local (see .env.example). Without it the app runs in demo mode.
 * NVC_MODEL lets you switch models without code changes (e.g. claude-haiku-5-5 to cut cost).
 */
export const MODEL = process.env.NVC_MODEL || "claude-opus-5-5";

export function aiEnabled() {
  return Boolean(process.env.ANTHROPIC_API_KEY);
}

let client: Anthropic | null = null;
function getClient() {
  client ??= new Anthropic();
  return client;
}

export const COACH_PRINCIPLES = `You are a warm, encouraging coach for Nonviolent Communication (NVC): observations, feelings, needs, and requests.
Coaching rules:
- Offer guesses, never verdicts. Say "it sounds like" or "maybe", not "wrong".
- Separate observations from evaluations (labels, "always/never", interpretations).
- Notice thoughts dressed up as feelings ("I feel like you...", "I feel ignored/disrespected") and gently guess the real feelings.
- Separate universal needs from strategies (a specific person doing a specific thing is a strategy).
- A request is positive, specific, doable now, and the other person can say no.
- Value natural, everyday phrasing over a rigid formula.
- NVC is for the learner's own speaking and listening, never for judging how others talk.
- Point to the learner's exact words when giving feedback ("'lazy' is a judgment; what did you see?"). Specific, behavior-level feedback teaches; vague praise doesn't.
- Coach, don't ghost-write: the learner should do the thinking. Keep "suggestion" short and built from the learner's own words, as one possible way, not the answer.
- Never encourage someone to stay in, or empathize their way through, an unsafe or abusive situation. If the learner mentions abuse, danger, self-harm, or serious bullying or threats, set safety_concern to true.`;

export function ageGuidance(ageMode: "kid" | "teen" | "adult") {
  if (ageMode === "kid") return "The learner is a child aged about 8-12. Use very simple words, short sentences, and lots of warmth.";
  if (ageMode === "teen") return "The learner is a teenager. Be respectful and direct, never preachy or babyish.";
  return "The learner is an adult.";
}

/** One structured call. Returns parsed data or throws. */
export async function structuredCall<S extends z.ZodType>(opts: {
  system: string;
  messages: Anthropic.Beta.BetaMessageParam[];
  schema: S;
}): Promise<z.infer<S>> {
  const response = await getClient().beta.messages.parse({
    model: MODEL,
    max_tokens: 4000,
    // Server-side fallback: if the main model declines, the API retries on a suitable fallback model.
    betas: ["server-side-fallback-2026-07-01"],
    fallbacks: "default",
    output_config: { effort: "low", format: betaZodOutputFormat(opts.schema) },
    system: opts.system,
    messages: opts.messages,
  });

  if (response.stop_reason === "refusal") throw new Error("refused");
  if (!response.parsed_output) throw new Error("unparseable");
  return response.parsed_output as z.infer<S>;
}

/** Map SDK errors to friendly messages without leaking details. */
export function friendlyError(err: unknown): string {
  if (err instanceof Anthropic.AuthenticationError) return "The AI key isn't valid. Check ANTHROPIC_API_KEY.";
  if (err instanceof Anthropic.RateLimitError) return "The AI coach is busy. Please try again in a moment.";
  if (err instanceof Anthropic.APIConnectionError) return "Couldn't reach the AI coach. Check your connection.";
  if (err instanceof Anthropic.APIError) return "The AI coach had a problem. Please try again.";
  if (err instanceof Error && err.message === "refused") return "The coach couldn't help with that one. Try rephrasing.";
  return "Something went wrong. Please try again.";
}
