import { ProductCategoryEnum } from "../utils/constants.js";
import { ObjectIDSchema } from "../utils/zod.js"
import { z } from "zod/v4"

export const ProductInputSchema = z.object({
    _id: ObjectIDSchema.optional(),
    title: z.string(),
    price: z.number().positive(),
    description: z.string(),
    category: z.enum(Object.values(ProductCategoryEnum)),
    image: z.url(),
    rating: z.object({
        rate: z.number().min(0).max(5),
        count: z.number().min(0),
    }),
} as const);