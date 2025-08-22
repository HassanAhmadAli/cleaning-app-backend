import { AdminInputSchema } from "./admin.zod.js";
import { z } from "zod/v4";

export const RegionalAdminInputSchema = AdminInputSchema.extend({
  region: z.string(),
})

export const changePasswordSchema = z.object({
  password: z.string().min(8),
  new_password: z.string().min(8),
  passwordConfirm: z.string().min(8),

});