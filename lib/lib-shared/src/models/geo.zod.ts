import { ObjectIDSchema } from "../utils/zod.js";
import { z } from "zod/v4"
export const geoInputSchema = z.object({
    _id: ObjectIDSchema.optional(),
    lat: z.string(),
    lng: z.string(),
} as const);
