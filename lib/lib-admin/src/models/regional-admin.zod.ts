import { AdminInputSchema } from "./admin.zod.js";
import { z } from "zod/v4";

export const RegionalAdminInputSchema = AdminInputSchema.extend({
  region: z.string(),
})