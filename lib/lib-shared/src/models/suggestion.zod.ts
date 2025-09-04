import { z } from "zod/v4"
import { ObjectIDSchema } from "../utils/zod.js";

export const SuggestionInputSchema = z.object({
    _id: ObjectIDSchema.optional(),
    title: z.string(),
    description: z.string(),
    status: z.enum(["pending", "reviewed", "approved", "rejected"])
} as const);