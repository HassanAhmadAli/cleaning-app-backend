import { type Request, type Response, type NextFunction } from "express";
import {
  SuperAdminModel,
  LoginSuperAdminInputSchema
} from "@/models/super-admin.js";
import { comparePasswordWithHash, AppError } from "@spark/lib-shared"


const invalidLoginMessage = "Invalid Email Or Password";

export const login = async (req: Request, res: Response, next: NextFunction) => {
  const { email, password } = LoginSuperAdminInputSchema.parse(req.body);

  const superadmin = await SuperAdminModel.findOne({ email });
  if (!superadmin) {
    return next(new AppError(invalidLoginMessage, 409));
  }
  
  
  const validPassword = await comparePasswordWithHash(
    { rawPassword: password, hashedPassword: superadmin.password }
  );

  if (!validPassword) {
    return next(new AppError(invalidLoginMessage, 409));
  }
   const token = superadmin.getJsonWebToken()
  
  res.status(200).json({ state: "success",message:"Login successfully",token:token });
}