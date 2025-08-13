import { type Request, type Response, type NextFunction } from "express";
import {LoginSuperAdminInputSchema} from "@/models/super-admin.zod.js";
import { SuperAdminModel,
    comparePasswordWithHash
 } from "@/models/super-admin.js";
import { AppError } from "@/../../lib/lib-shared/src/utils/errors.js";
const invalidLoginMessage = "Invalid Email Or Password";

export const login = async (req: Request, res: Response, next: NextFunction) => {
    const data = LoginSuperAdminInputSchema.parse(req.body);
    const superadmin = await SuperAdminModel.findOne({ email: data.email });
    if (!superadmin) {
      return next(new AppError(invalidLoginMessage, 409));
    }
    const validPassword = await comparePasswordWithHash(
      data.password,
      data.password
    );
    if (!validPassword) {
      return next(new AppError(invalidLoginMessage, 409));
    }
    // const token = admin.getJsonWebToken();
    res.status(200).json({ state: "success" });
  }