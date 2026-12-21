import { z } from "zod";

export const updateSettingsSchema = z
  .object({
    theme: z.enum(["LIGHT", "DARK", "SYSTEM"]),
    defaultModelId: z.string().uuid().nullable(), // null = clear the default model
    streamEnabled: z.boolean(),
  })
  .partial() // all fields optional, because it's PATCH
  .strict() // reject unknown fields
  .refine((d) => Object.keys(d).length > 0, {
    message: "Send at least one field to update",
  });

export type UpdateSettingsInput = z.infer<typeof updateSettingsSchema>;