import { z } from "zod";

/** Shared between the server (API routes) and the browser (UI types). */

const ComponentCheck = z.object({
  present: z.boolean().describe("True if this part is clearly present in the learner's words."),
  note: z.string().describe("One short, warm sentence about this part. Offer a guess, never a verdict."),
});

export const CoachingSchema = z.object({
  observation: ComponentCheck,
  feeling: ComponentCheck,
  need: ComponentCheck,
  request: ComponentCheck,
  encouragement: z.string().describe("One sentence naming something the learner did well."),
  suggestion: z.string().describe("One natural, everyday way they could say it. Not robotic, under 45 words."),
});
export type Coaching = z.infer<typeof CoachingSchema>;

export const PracticeReplySchema = z.object({
  reply: z.string().describe("The character's next line, in character, 1-3 sentences."),
  coaching: CoachingSchema,
  safety_concern: z
    .boolean()
    .describe("True if the learner describes abuse, danger, or self-harm, or seems to be in crisis."),
});
export type PracticeReply = z.infer<typeof PracticeReplySchema>;

export const FeedbackSchema = z.object({
  coaching: CoachingSchema,
  safety_concern: z.boolean(),
});
export type FeedbackResult = z.infer<typeof FeedbackSchema>;

/** Request bodies */
export const ChatTurn = z.object({ role: z.enum(["user", "assistant"]), content: z.string().max(1200) });
export const PracticeRequest = z.object({
  personaId: z.string(),
  ageMode: z.enum(["kid", "teen", "adult"]),
  history: z.array(ChatTurn).max(30),
});
export const FeedbackRequest = z.object({
  prompt: z.string().max(600).describe("The blaming sentence or situation being translated"),
  attempt: z.string().min(1).max(1200),
  ageMode: z.enum(["kid", "teen", "adult"]),
});

/** What every AI endpoint returns to the browser. `mode` tells the UI whether this was the real AI or the offline demo. */
export type ApiResult<T> =
  | { ok: true; mode: "ai" | "demo"; data: T }
  | { ok: false; error: string; safety?: SafetyNotice };

export type SafetyNotice = { message: string; resources: { label: string; detail: string }[] };
