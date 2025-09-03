import { type Response, type NextFunction } from "express";
import { type AuthRequest } from "@/middleware/auth.js";
import { z } from "zod/v4";
import { comparePasswordWithHash, AppError, hashPassword, ObjectIDSchema } from "@spark/lib-shared";
import { CompanyAdminModel,CompanyAdminInputSchema} from "@spark/lib-admin"

export const RequstBodyParser = CompanyAdminInputSchema.pick({
  password: true,
}).extend({
  new_password: z.string().min(8),
  passwordConfirm: z.string().min(8),
});

export const changePassword = async (req: AuthRequest, res: Response, next: NextFunction) => {
  const id = ObjectIDSchema.parse(req.id);
  const data = RequstBodyParser.parse(req.body);
  const isExist = await CompanyAdminModel.findById(id);
  if (isExist == undefined) {
    return next(new AppError("Company-admin is not found ", 404));
  }
  const validPassword = await comparePasswordWithHash({
    rawPassword: data.password,
    hashedPassword: isExist.password
  });
  if (!validPassword) {
    return next(new AppError("Invalid current password", 409));
  }
  if (data.new_password !== data.passwordConfirm) {
    return next(new AppError("Password Confirmation incorrect", 400));
  }
  await CompanyAdminModel.findByIdAndUpdate(id, { password: await hashPassword({ rawPassword: data.new_password }) }, { new: true });
  res.status(200).json({
    state: "Success",
    message: "Updated password successfully",
  });
}