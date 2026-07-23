import { z } from "zod";

export const entityTypeSchema = z.enum(["idea", "feature", "task", "decision", "knowledge", "architecture", "risk", "question", "goal"]);

export const proposedUpdateSchema = z.object({
  type: entityTypeSchema,
  title: z.string().min(3).max(120),
  summary: z.string().min(8).max(1000),
  area: z.string().min(2).max(80),
  rationale: z.string().max(1000).optional(),
});

export const discussionSummarySchema = z.object({
  finalSummary: z.string().min(10),
  decisions: z.array(proposedUpdateSchema.extend({ type: z.literal("decision") })),
  ideas: z.array(proposedUpdateSchema.extend({ type: z.literal("idea") })),
  tasks: z.array(proposedUpdateSchema.extend({ type: z.literal("task") })),
  openQuestions: z.array(proposedUpdateSchema.extend({ type: z.literal("question") })),
  risks: z.array(proposedUpdateSchema.extend({ type: z.literal("risk") })),
  rejectedAlternatives: z.array(z.object({ title: z.string(), reason: z.string() })),
});

export type DiscussionSummary = z.infer<typeof discussionSummarySchema>;

export function parseStructuredOutput<T>(schema: z.ZodSchema<T>, value: unknown): { success: true; data: T } | { success: false; error: string } {
  const result = schema.safeParse(value);
  if (result.success) return { success: true, data: result.data };
  return { success: false, error: result.error.issues.map((issue) => `${issue.path.join(".")}: ${issue.message}`).join("; ") };
}
