import { ObjectIDSchema } from "../utils/zod.js";
import { z } from "zod/v4"
export const orderEmployeeInputSchema = z.object({
    order: ObjectIDSchema,
    employeeIds: z.array(ObjectIDSchema),
    status: z.enum( ["Active", "Failed"]),
   
} as const);
