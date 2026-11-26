import { RATE_LIMIT_MESSAGE, rateLimited } from "@/lib/ai/rate-limit";
import { z } from "zod";
import { aiEnabled, ageGuidance, COACH_PRINCIPLES, friendlyError, structuredCall } from "@/lib/ai/claude";
import { demoCoach } from "@/lib/ai/demo";
import { personaById } from "@/lib/ai/personas";
import { SAFETY_NOTICE, screenForCrisis } from "@/lib/ai/safety";
import { ChatTurn, type ApiResult } from "@/lib/ai/schemas";

/** Request body for the nudge button. Schema lives here on purpose: it is only used by this route. */
const HintRequest = z.object({
  personaId: z.string(),
  ageMode: z.enum(["kid", "teen", "adult"]),
  history: z.array(ChatTurn).min(1).max(30),
});

/** Structured output for one nudge. */
const HintSchema = z.object({
  hint: z
    .string()
    .describe("ONE short question or pointer, under 15 words, that helps the learner find their own next words. Never a full sentence to say."),
  safety_concern: z.boolean().describe("True if the learner describes abuse, danger, self-harm, or seems to be in crisis."),
});

/** Offline nudges, one per NVC part. Picked by the first part the last learner message seems to lack. */
const DEMO_NUDGES = {
  observation: "What did you actually see or hear happen?",
  feeling: "What feeling is underneath this for you?",
  need: "What matters most to you about this?",
  request: "What could you ask for that they could say yes or no to?",
} as const;

/**
 * POST /api/hint
 * Body: { personaId, ageMode, history: [{role, content}] }
 * Returns ApiResult<{hint: string}>: one Socratic question or pointer for the learner's next reply.
 * The hint never writes the learner's words, and it is not stored anywhere.
 */
export async function POST(request: Request) {
  const parsed = HintRequest.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return Response.json({ ok: false, error: "Invalid request." } satisfies ApiResult<never>, { status: 400 });

  const { personaId, ageMode, history } = parsed.data;
  if (aiEnabled() && rateLimited(request)) {
    return Response.json({ ok: false, error: RATE_LIMIT_MESSAGE } satisfies ApiResult<never>, { status: 429 });
  }
  const persona = personaById(personaId);
  if (!persona) return Response.json({ ok: false, error: "Unknown character." } satisfies ApiResult<never>, { status: 404 });
  if (ageMode === "kid") {
    return Response.json({ ok: false, error: "Nudges are for teens and adults. Try Drills instead!" } satisfies ApiResult<never>, { status: 403 });
  }

  const learnerTurns = history.filter((t) => t.role === "user").length;
  if (learnerTurns > persona.turnLimit) {
    return Response.json(
      { ok: false, error: "This practice session is complete. Tap End & review to see your summary, or start over." } satisfies ApiResult<never>,
      { status: 400 },
    );
  }

  if (history.some((t) => t.role === "user" && screenForCrisis(t.content))) {
    return Response.json({ ok: false, error: "safety", safety: SAFETY_NOTICE } satisfies ApiResult<never>);
  }

  if (!aiEnabled()) {
    const lastLearner = [...history].reverse().find((t) => t.role === "user")?.content ?? "";
    const coaching = lastLearner ? demoCoach(lastLearner) : null;
    const missing = coaching ? (["observation", "feeling", "need", "request"] as const).find((part) => !coaching[part].present) : "observation";
    const hint = missing ? DEMO_NUDGES[missing] : "What do you most want them to hear from you?";
    return Response.json({ ok: true, mode: "demo", data: { hint } } satisfies ApiResult<{ hint: string }>);
  }

  const system = `${COACH_PRINCIPLES}

The learner is in a role-play with ${persona.name} (their ${persona.relationship.toLowerCase()}) and has asked for a nudge before their next reply.
Give ONE nudge: a single short question or pointer (under 15 words) that helps them find their own words. Example: "What did you actually see happen?"
Rules:
- Never write a sentence the learner could say, and never write their reply.
- Aim at the part they seem to be missing: observation (what happened), feeling, need, or request. Do not lecture or name the framework.
- Plain and warm. At most one question.
- If the learner mentions abuse, danger, self-harm, or threats, set safety_concern to true.
${ageGuidance(ageMode)}
Scenario: ${persona.situation}
Goal: ${persona.goal}`;

  // Scene setup first, as in the practice route. The nudge request is the final user turn.
  const messages = [
    { role: "user" as const, content: `[Scene starts. ${persona.name} speaks first.]` },
    ...history.map((t) => ({ role: t.role, content: t.content })),
    { role: "user" as const, content: "[The learner asked for a nudge before replying. Give one short question or pointer.]" },
  ];

  try {
    const data = await structuredCall({ system, messages, schema: HintSchema });
    if (data.safety_concern) return Response.json({ ok: false, error: "safety", safety: SAFETY_NOTICE } satisfies ApiResult<never>);
    return Response.json({ ok: true, mode: "ai", data: { hint: data.hint } } satisfies ApiResult<{ hint: string }>);
  } catch (err) {
    console.error("hint error", err);
    return Response.json({ ok: false, error: friendlyError(err) } satisfies ApiResult<never>, { status: 502 });
  }
}
