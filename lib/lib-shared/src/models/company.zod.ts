import { ObjectIDSchema } from "../utils/zod.js";
import { z } from "zod/v4"
export const companyInputSchema = z.object({
    _id: ObjectIDSchema.optional(),
    companyName: z.string(),
    commercialRegister: z.string(),
    industrialRegister: z.string(),
    descripttion: z.string(),
    address: z.string().optional(),
    openTime: z.string().optional(),
    closedTime: z.string().optional(),
    Region: ObjectIDSchema.optional()
} as const);
