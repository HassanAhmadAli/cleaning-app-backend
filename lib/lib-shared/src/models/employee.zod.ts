import { UserInputSchema } from "./user.zod.js";
import { z } from "zod/v4"
export const EmplyeeInputSchema = UserInputSchema.extend({} as const)

export const changePasswordSchema = z.object({
  password: z.string().min(8),
  new_password: z.string().min(8),
  passwordConfirm: z.string().min(8),
  email: z.email(),
  

});