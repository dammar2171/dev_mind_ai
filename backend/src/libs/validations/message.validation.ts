import { z } from 'zod';

export const createMessageSchema = z
  .object({
    content: z.string().trim().min(1, 'Message content is required').max(16000),
    modelId: z.string().uuid().optional(),
  })
  .strict();

export type CreateMessageInput = z.infer<typeof createMessageSchema>;
