import { type Response, type NextFunction } from "express";
import { type AuthRequest } from "@/middleware/auth.middleware.js";
import { z } from "zod/v4";
import {
  SuperAdminModel,
  SuperAdminInputSchema
} from "@/models/super-admin.js";
import { comparePasswordWithHash, AppError, hashPassword } from "@spark/lib-shared"

export const RequstBodyParser = SuperAdminInputSchema.pick({
  password: true,
}).extend({
  new_password: z.string().min(8),
  passwordConfirm: z.string().min(8),
});


export const changePassword = async (req: AuthRequest, res: Response, next: NextFunction) => {
  const id = req.id;
  const data = RequstBodyParser.parse(req.body);
  const isExist = await SuperAdminModel.findById(id);
  if (!isExist) {
    return next(new AppError("super-admin is not found ", 404));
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
  await SuperAdminModel.findByIdAndUpdate(id, { password: await hashPassword({ rawPassword: data.new_password }) }, { new: true });
  res.status(200).json({
    state: "Success",
    message: "Updated password successfully",

  });
}