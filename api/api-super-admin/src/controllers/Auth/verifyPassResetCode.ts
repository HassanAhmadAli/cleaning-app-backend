import { type Request, type Response, type NextFunction } from "express";
import { z } from "zod/v4";
import jsonwebtoken from "jsonwebtoken"
import {
  SuperAdminModel
} from "@/models/super-admin.js";
import { AppError, env } from "@spark/lib-shared"
//zod schema
const RequestBodyParser = z.object({
  resetCode: z.number().refine((val) => val.toString().length >= 6, {
    message: "The resetCode must contain at least 6 digits"
  })
});
export const verifyPassResetCode = async (req: Request, res: Response, next: NextFunction) => {
  const data = RequestBodyParser.parse(req.body);
  const admin = await SuperAdminModel.findOne({
    'verificationPin.pin': data.resetCode,
    'verificationPin.expiresAt': { $gt: Date.now() },
  });

if (admin == undefined) {
    return next(new AppError("Reset code invalid or expired", 400));
  }
  await admin.updateOne({ passwordResetVerified: true })

  const token = jsonwebtoken.sign({ _id: admin._id }, env.jwtPrivateKey, { expiresIn: "20m" });

  res.status(200).json({
    status: 'Success',
    message: "Correct resetCode ",
    token: token
  });
}