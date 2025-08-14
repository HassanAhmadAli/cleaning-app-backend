import { ObjectIDSchema } from "../utils/zod.js";
import { z } from "zod/v4"
export const companyInputSchema = z.object({
    _id: ObjectIDSchema.optional(),
    name: z.string(),
    catchPhrase: z.string(),
    bs: z.string(),
    category: z.string()
} as const);
