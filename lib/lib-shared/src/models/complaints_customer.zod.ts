import { ObjectIDSchema } from "../utils/zod.js"
import { z } from "zod/v4"

export const ComplaintsCustomerInputSchema = z.object({
    companyId: ObjectIDSchema,
    title: z.string(),
    description: z.string(),
    status:z.enum(["pending","in_progress","resolved","rejected"])
    
 
} as const);