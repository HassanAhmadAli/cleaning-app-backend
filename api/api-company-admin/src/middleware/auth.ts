import { type Request, type Response, type NextFunction } from "express";
import { env, AppError, ObjectIDSchema } from "@spark/lib-shared"
import { CompanyAdminModel} from "@spark/lib-admin"
import jsonwebtoken from "jsonwebtoken";
import _ from "lodash";
import { z } from "zod/v4";
export interface AuthRequest extends Request {
  id?: unknown;
}
export const auth = async (req: AuthRequest, _res: Response, next: NextFunction) => {
  const authorizationHeader = req.header("authorization");
  if (!authorizationHeader?.startsWith("Bearer ")) {
    return next(new AppError("Access Denied. No token provided.", 401));
    return;
  }
  try {
    const token = authorizationHeader.split(" ")[1];
    if (!token) {
      return next(new AppError("Access Denied. No token provided.", 401));
    }
    const decoded = jsonwebtoken.verify(token, env.jwtPrivateKey);
    const _id = z.object({ _id: ObjectIDSchema }).parse(decoded)
    const isExist = await CompanyAdminModel.findById(_id);
    if (!isExist) {
      return next(new AppError("Company-Admin is not found ", 404));
    }
      if (isExist.isVerified == false) {
      return next(new AppError("Your Account is not verified", 401));
    }
    if (isExist.status == 'blocked') {
      return next(new AppError("You cannot access to this action", 403));
    }
    req.id = isExist._id;
    return next();
  } catch (error: unknown) {
    if (error instanceof jsonwebtoken.TokenExpiredError) {
      return next(new AppError("Reset expired Token", 400));
    }
    return next(new AppError("Invalid Token", 400));
  }
};