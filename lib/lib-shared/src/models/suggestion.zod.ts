import { z } from "zod/v4"

export const SuggestionInputSchema = z.object({
    title: z.string(),
    description: z.string(),
    status: z.enum(["pending", "reviewed", "approved", "rejected"])
} as const);