import { type Request, type Response, type NextFunction } from "express";
import {RegionalAdminModel,RegionalAdminInputSchema} from "@spark/lib-admin"
import { AppError, sendingMail } from "@spark/lib-shared"

//zod schema
const forgetPasswordSchema = RegionalAdminInputSchema.pick({
  email: true
});
export const forgetPassword = async (req: Request, res: Response, next: NextFunction) => {
  const data = forgetPasswordSchema.parse(req.body);
  const admin = await RegionalAdminModel.findOne({ email: data.email });
  if (!admin) {
    return next(new AppError("Regional-admin is not found ", 404));
  }
  else {
    const resetCode = Math.floor(100000 + Math.random() * 900000);
    const info = await RegionalAdminModel.findOneAndUpdate({ email: data.email }, {
      'verificationPin.pin': resetCode,
      'verificationPin.expiresAt': Date.now() + 15 * 60 * 1000,
    }, { new: true })
    await sendingMail({
      from: 'env.email',
      to: data.email,
      subject: "Verification Code to reset password for CFY Store(valid for 15 min)",
      text: `Hi ${info?.name},\nWe received a request to reset the password on your CFY Account. \n ${resetCode} \n Enter this code to complete the reset. \n Thanks for helping us keep your account secure.\n The CFY Team`,
    });
    console.log(`code: ${resetCode}`);
    
    res
      .status(200)
      .json({ status: 'Success', message: "A code has been sent", Time: info?.verificationPin?.expiresAt });
  }
}