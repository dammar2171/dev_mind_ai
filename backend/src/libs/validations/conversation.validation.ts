import { z } from "zod";

export const createConversationSchema = z
  .object({
    title: z.string().trim().min(1, "Title cannot be empty").max(200),
    preset: z.enum(["GENERAL", "CODING", "DEBUGGING"]),
    defaultModelId: z.string().uuid().nullable(),
  })
  .partial()
  .strict();

export const updateConversationSchema = z
  .object({
    title: z.string().trim().min(1, "Title cannot be empty").max(200),
    preset: z.enum(["GENERAL", "CODING", "DEBUGGING"]),
    status: z.enum(["ACTIVE", "ARCHIVED"]),
    defaultModelId: z.string().uuid().nullable(),
  })
  .partial()
  .strict()
  .refine((d) => Object.keys(d).length > 0, {
    message: "Send at least one field to update",
  });

export const listConversationsQuerySchema = z
  .object({
    status: z.enum(["ACTIVE", "ARCHIVED", "ALL"]).default("ACTIVE"),
  })
  .strict();

export type CreateConversationInput = z.infer<typeof createConversationSchema>;
export type UpdateConversationInput = z.infer<typeof updateConversationSchema>;
export type ListConversationsQuery = z.infer<typeof listConversationsQuerySchema>;
