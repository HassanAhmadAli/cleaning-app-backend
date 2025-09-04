import {  z } from "zod/v4"

export const BunchInputSchema = z.object({
    title: z.string(),
    description: z.array(z.string()),
    price:z.number()

} as const);