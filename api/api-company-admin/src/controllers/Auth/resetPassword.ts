import { type Response, type NextFunction } from "express";
import {  AppError, hashPassword, changePasswordSchema } from "@spark/lib-shared"
import { CompanyAdminModel} from "@spark/lib-admin"
import type { AuthRequest } from "@/middleware/auth.js";
import { z } from "zod/v4";

//zod schema
export const RequestBodyParser = changePasswordSchema.pick({
  new_password: true,
  passwordConfirm: true,

}).extend({
  email: z.email()
});;
export const resetPassword = async (req: AuthRequest, res: Response, next: NextFunction) => {

  const data = RequestBodyParser.parse(req.body);
  const admin = await CompanyAdminModel.findOne({email:data.email});
  if (admin == undefined) {
    return next(new AppError("Company-admin is not found ", 404));
  }

  if (!admin?.passwordResetVerified) {
    return next(new AppError("Reset code not verified", 404));
  }
  if (data.new_password !== data.passwordConfirm) {
    return next(new AppError("Password Confirmation incorrect", 400));
  }
  const password = await hashPassword({ rawPassword: data.new_password });
  await CompanyAdminModel.findByIdAndUpdate(admin._id, {
    password, 'verificationPin.pin': null, 'verificationPin.expiresAt': null
  }, { new: true });
  admin.passwordResetVerified = undefined
  await admin.save()

  res.status(200).json({ status: "success", message: "Password Changed Successfully" });
}