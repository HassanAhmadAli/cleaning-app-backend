import { type Response, type NextFunction } from "express";
import { EmployeeModel, AppError, hashPassword, changePasswordSchema, ObjectIDSchema } from "@spark/lib-shared"
import type { AuthRequest } from "@/middleware/auth.js";

//zod schema
export const RequestBodyParser = changePasswordSchema.pick({
  new_password: true,
  passwordConfirm: true
});
export const resetPassword = async (req: AuthRequest, res: Response, next: NextFunction) => {
  const id = ObjectIDSchema.parse(req.id);
  const data = RequestBodyParser.parse(req.body);
  const admin = await EmployeeModel.findById(id);
  if (admin == undefined) {
    return next(new AppError("Employee is not found ", 404));
  }

  if (!admin?.passwordResetVerified) {
    return next(new AppError("Reset code not verified", 404));
  }
  if (data.new_password !== data.passwordConfirm) {
    return next(new AppError("Password Confirmation incorrect", 400));
  }
  const password = await hashPassword({ rawPassword: data.new_password });
  await EmployeeModel.findByIdAndUpdate(id, {
    password, 'verificationPin.pin': null, 'verificationPin.expiresAt': null
  }, { new: true });
  admin.passwordResetVerified = undefined
  await admin.save()
  const token = admin.getJsonWebToken();
  res.status(200).json({ status: "success", message: "Password Changed Successfully", token: token });
}