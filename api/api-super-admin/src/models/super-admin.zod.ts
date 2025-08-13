import {z} from "@/utils/zod.js";


export const AdminUserInputSchema = z.object({
  name: z.string().min(3),
  email: z.email(),
  password: z.string().min(8),
});
export const LoginSuperAdminInputSchema = AdminUserInputSchema.pick({
  email: true,
  password: true,
});
export const ChangeStatus = z.object({
  status: z.enum(["active", "blocked"])
});
export const updateProfiSchema = z.object({
  name: z.string().optional(),
  email: z.email().optional(),
});
export const FileSchema = z.object({
  originalname: z.string().min(1, "name is required"),
  mimetype: z.enum(['image/jpeg', 'image/peg', 'image/jpg', 'image/gif', 'image/webp'], "it must be a image jpeg|jpg|png|gif|webp"),
  size: z.number().max(5 * 1024 * 1024, "Maximum image size")
});
export const changePasswordSchema = z.object({
  password: z.string().min(8),
  new_password: z.string().min(8),
  passwordConfirm: z.string().min(8),

});
export const forgetPasswordSchema = AdminUserInputSchema.pick({
  email: true

});
export const verifyPassResetCode = z.object({
  resetCode: z.number().min(6)
});
export const resetPasswordSchema = changePasswordSchema.pick({
  new_password: true,
  passwordConfirm: true

});