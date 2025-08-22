import { z } from "zod/v4"

export const SuggestionInputSchema = z.object({
    title: z.string(),
    description: z.string(),
 
} as const);