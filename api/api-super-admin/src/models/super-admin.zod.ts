import { AdminInputSchema } from "@spark/lib-admin";
import { z } from "zod/v4";

export const SuperAdminInputSchema = AdminInputSchema.extend({
  // add more here
});
export const ChangeStatus = z.object({
  status: z.enum(["active", "blocked"])
});
export const LoginSuperAdminInputSchema = SuperAdminInputSchema.pick({
  email: true,
  password: true,
});
export const updateProfiSchema = SuperAdminInputSchema.pick({
  name: true,
  email: true,
}).partial();

export const changePasswordSchema = SuperAdminInputSchema.pick({
  password: true,
}).extend({
  new_password: z.string().min(8),
  passwordConfirm: z.string().min(8),
});
export const forgetPasswordSchema = SuperAdminInputSchema.pick({
  email: true
});
export const verifyPassResetCode = z.object({
  resetCode: z.number().min(6)
});
export const resetPasswordSchema = changePasswordSchema.pick({
  new_password: true,
  passwordConfirm: true
});