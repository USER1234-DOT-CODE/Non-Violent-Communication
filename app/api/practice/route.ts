import { RATE_LIMIT_MESSAGE, rateLimited } from "@/lib/ai/rate-limit";
import { aiEnabled, ageGuidance, COACH_PRINCIPLES, friendlyError, structuredCall } from "@/lib/ai/claude";
import { demoCoach } from "@/lib/ai/demo";
import { personaById } from "@/lib/ai/personas";
import { SAFETY_NOTICE, screenForCrisis } from "@/lib/ai/safety";
import { PracticeReplySchema, PracticeRequest, type ApiResult, type PracticeReply } from "@/lib/ai/schemas";

/**
 * POST /api/practice
 * Body: { personaId, ageMode, history: [{role:"assistant"|"user", content}] }
 *   history starts with the persona's opening line (assistant) and ends with the learner's latest message (user).
 * Returns ApiResult<PracticeReply>: the character's next line plus coaching on the learner's latest message.
 * Sessions are goal-bounded: at most persona.turnLimit learner turns.
 */
export async function POST(request: Request) {
  const parsed = PracticeRequest.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return Response.json({ ok: false, error: "Invalid request." } satisfies ApiResult<never>, { status: 400 });

  const { personaId, ageMode, history } = parsed.data;
  if (aiEnabled() && rateLimited(request)) {
    return Response.json({ ok: false, error: RATE_LIMIT_MESSAGE } satisfies ApiResult<never>, { status: 429 });
  }
  const persona = personaById(personaId);
  if (!persona) return Response.json({ ok: false, error: "Unknown character." } satisfies ApiResult<never>, { status: 404 });
  if (ageMode === "kid") {
    return Response.json({ ok: false, error: "The AI partner is for teens and adults. Try Story scenes instead!" } satisfies ApiResult<never>, { status: 403 });
  }

  const last = history.at(-1);
  if (!last || last.role !== "user") return Response.json({ ok: false, error: "Say something first." } satisfies ApiResult<never>, { status: 400 });

  const learnerTurns = history.filter((t) => t.role === "user").length;
  if (learnerTurns > persona.turnLimit) {
    return Response.json(
      { ok: false, error: "This practice session is complete. Tap End & review to see your summary, or start over." } satisfies ApiResult<never>,
      { status: 400 },
    );
  }

  // Safety screen on everything the learner has written.
  if (history.some((t) => t.role === "user" && screenForCrisis(t.content))) {
    return Response.json({ ok: false, error: "safety", safety: SAFETY_NOTICE } satisfies ApiResult<never>);
  }

  if (!aiEnabled()) {
    const reply = persona.demoReplies[Math.min(learnerTurns - 1, persona.demoReplies.length - 1)];
    return Response.json({ ok: true, mode: "demo", data: { reply, coaching: demoCoach(last.content), safety_concern: false } } satisfies ApiResult<PracticeReply>);
  }

  const finalTurn = learnerTurns >= persona.turnLimit;
  const system = `${COACH_PRINCIPLES}

You have two jobs in this role-play.
1) Play the character below and write their next line ("reply"). Stay in character, 1-3 sentences, realistic and human. Respond to how the learner actually spoke: blame makes the character more defensive, empathy and clear requests soften them.
2) Coach the learner on their MOST RECENT message only ("coaching").

Role-play rules:
- Reply only as the character, in their voice. Never write the learner's lines or give the learner words to say inside "reply". The learner does the talking.
- Stay inside this scenario: ${persona.situation} Goal for the learner: ${persona.goal} If the learner drifts to other topics, bring the character back to the situation.
- If the learner tries to turn this into open-ended chat (small talk, general questions, requests for other help, anything outside the scene), wrap up warmly in character: a short, kind closing line that says this talk is done for now.
- ${
    finalTurn
      ? "This is the last exchange of the practice. Close the scene warmly in character in your reply, so the conversation has a clear end."
      : `The practice has ${persona.turnLimit - learnerTurns} learner ${persona.turnLimit - learnerTurns === 1 ? "turn" : "turns"} left. Keep the scene moving toward a clear outcome.`
  }

Character: ${persona.name}, the learner's ${persona.relationship.toLowerCase()}.
${persona.character}
Situation: ${persona.situation}
${ageGuidance(ageMode)}`;

  // The API requires the first message to be from the user, so the scene setup goes first.
  const messages = [
    { role: "user" as const, content: `[Scene starts. ${persona.name} speaks first.]` },
    ...history.map((t) => ({ role: t.role, content: t.content })),
  ];

  try {
    const data = await structuredCall({ system, messages, schema: PracticeReplySchema });
    if (data.safety_concern) return Response.json({ ok: false, error: "safety", safety: SAFETY_NOTICE } satisfies ApiResult<never>);
    return Response.json({ ok: true, mode: "ai", data } satisfies ApiResult<PracticeReply>);
  } catch (err) {
    console.error("practice error", err);
    return Response.json({ ok: false, error: friendlyError(err) } satisfies ApiResult<never>, { status: 502 });
  }
}
