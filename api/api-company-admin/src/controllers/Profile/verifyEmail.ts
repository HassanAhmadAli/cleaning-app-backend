import { type Response, type NextFunction } from "express";
import { z } from "zod/v4";
import {  AppError, ObjectIDSchema } from "@spark/lib-shared"
import { CompanyAdminModel} from "@spark/lib-admin"
import type { AuthRequest } from "@/middleware/auth.js";

//zod schema
const RequestBodyParser = z.object({
  resetCode: z.number().refine((val) => val.toString().length >= 6, {
    message: "The resetCode must contain at least 6 digits"
  })
});

export const verifyEmail = async (req: AuthRequest, res: Response, next: NextFunction) => {
  const id = ObjectIDSchema.parse(req.id);
  const data = RequestBodyParser.parse(req.body);
  const admin = await CompanyAdminModel.findOne({
    _id: id,
    'verificationPin.pin': data.resetCode,
    'verificationPin.expiresAt': { $gt: Date.now() },
  });

  if (admin == undefined) {
    return next(new AppError("Reset code invalid or expired", 400));
  }

  await admin.updateOne({ email: admin.PendingEmail, 'verificationPin.pin': null, 'verificationPin.expiresAt': null })
  admin.PendingEmail = undefined;
  await admin.save()

  res.status(200).json({
    status: 'Success',
    message: "Updated email successfully ",

  });
  return;
}