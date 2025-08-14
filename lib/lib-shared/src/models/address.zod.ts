import { ObjectIDSchema } from "../utils/zod.js";
import { z } from "zod/v4"
import { geoInputSchema } from "./geo.zod.js";
export const addressInputSchema = z.object({
    _id: ObjectIDSchema.optional(),
    street: z.string(),
    suite: z.string(),
    city: z.string(),
    zipcode: z.string(),
    geo: geoInputSchema,
} as const);