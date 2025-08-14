import { AdminInputSchema } from "@spark/lib-admin";
import { z } from "zod/v4";

export const SuperAdminInputSchema = AdminInputSchema.extend({
  // add more here
});

export const LoginSuperAdminInputSchema = SuperAdminInputSchema.pick({
  email: true,
  password: true,
});
