import { AdminInputSchema } from "@spark/lib-admin";
import { z } from "zod/v4";
export const RegionalAdminInputSchema = AdminInputSchema.extend({
  region: z.string(),
  
})