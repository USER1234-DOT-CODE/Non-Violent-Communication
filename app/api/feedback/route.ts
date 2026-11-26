import { RATE_LIMIT_MESSAGE, rateLimited } from "@/lib/ai/rate-limit";
import { aiEnabled, ageGuidance, COACH_PRINCIPLES, friendlyError, structuredCall } from "@/lib/ai/claude";
import { demoCoach } from "@/lib/ai/demo";
import { SAFETY_NOTICE, screenForCrisis } from "@/lib/ai/safety";
import { FeedbackRequest, FeedbackSchema, type ApiResult, type FeedbackResult } from "@/lib/ai/schemas";

/**
 * POST /api/feedback
 * Body: { prompt, attempt, ageMode }
 *   prompt  = the blaming sentence or situation the learner is translating
 *   attempt = what the learner wrote
 * Returns ApiResult<FeedbackResult> with coaching on all four parts.
 * Works for kids too (it's one-shot feedback, not open chat).
 */
export async function POST(request: Request) {
  const parsed = FeedbackRequest.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return Response.json({ ok: false, error: "Invalid request." } satisfies ApiResult<never>, { status: 400 });
  const { prompt, attempt, ageMode } = parsed.data;
  if (aiEnabled() && rateLimited(request)) {
    return Response.json({ ok: false, error: RATE_LIMIT_MESSAGE } satisfies ApiResult<never>, { status: 429 });
  }

  if (screenForCrisis(attempt)) return Response.json({ ok: false, error: "safety", safety: SAFETY_NOTICE } satisfies ApiResult<never>);

  if (!aiEnabled()) {
    return Response.json({ ok: true, mode: "demo", data: { coaching: demoCoach(attempt), safety_concern: false } } satisfies ApiResult<FeedbackResult>);
  }

  const system = `${COACH_PRINCIPLES}

The learner is practicing "translation": rewriting a blaming or judging sentence into an honest, connecting one.
Give feedback on each of the four parts of their attempt, then one natural suggestion. Keep every note short.
${ageGuidance(ageMode)}`;

  try {
    const data = await structuredCall({
      system,
      messages: [{ role: "user", content: `Original sentence or situation: "${prompt}"\n\nMy translation: "${attempt}"` }],
      schema: FeedbackSchema,
    });
    if (data.safety_concern) return Response.json({ ok: false, error: "safety", safety: SAFETY_NOTICE } satisfies ApiResult<never>);
    return Response.json({ ok: true, mode: "ai", data } satisfies ApiResult<FeedbackResult>);
  } catch (err) {
    console.error("feedback error", err);
    return Response.json({ ok: false, error: friendlyError(err) } satisfies ApiResult<never>, { status: 502 });
  }
}
