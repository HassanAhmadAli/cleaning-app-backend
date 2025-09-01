import { type Response, type NextFunction } from "express";
import { type AuthRequest } from "@/middleware/auth.js";
import { RegionalAdminModel, changePasswordSchema } from "@spark/lib-admin"
import { AppError, hashPassword, ObjectIDSchema } from "@spark/lib-shared"

//zod schema
export const resetPasswordSchema = changePasswordSchema.pick({
  new_password: true,
  passwordConfirm: true
});
export const resetPassword = async (req: AuthRequest, res: Response, next: NextFunction) => {
  const id = ObjectIDSchema.parse(req.id);
  const data = resetPasswordSchema.parse(req.body);
  const admin = await RegionalAdminModel.findById(id);
  if (admin == undefined) {
    return next(new AppError("Regional-admin is not found ", 404));
  }

  if (!admin?.passwordResetVerified) {
    return next(new AppError("Reset code not verified", 404));
  }
  if (data.new_password !== data.passwordConfirm) {
    return next(new AppError("Password Confirmation incorrect", 400));
  }
  await RegionalAdminModel.findByIdAndUpdate(id, {
    password: await hashPassword({ rawPassword: data.new_password }), 'verificationPin.pin': null, 'verificationPin.expiresAt': null
  }, { new: true });

  admin.passwordResetVerified = undefined
  await admin.save()
  const token = admin.getJsonWebToken();
  res.status(200).json({ status: "success", message: "Password Changed Successfully", token: token });
}