import { type Request, type Response, type NextFunction } from "express";
import { env, AppError, ObjectIDSchema } from "@spark/lib-shared"
import jsonwebtoken from "jsonwebtoken";
import { z } from "zod/v4";
import { SuperAdminModel } from "@/models/super-admin.js";
export interface AuthRequest extends Request {
  id?: unknown;
}
const auth = async (req: AuthRequest, _res: Response, next: NextFunction) => {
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
<<<<<<< HEAD:api/api-super-admin/src/middleware/auth.middleware.ts
  
    

=======
>>>>>>> c0b9ac4d40b2ac85d9a0ae4d3a9100a378beefcb:api/api-super-admin/src/middleware/auth.ts
    const _id = z.object({ _id: ObjectIDSchema }).parse(decoded)
    const isExist = await SuperAdminModel.findById(_id);
    if (!isExist) {
      return next(new AppError("super-admin is not found ", 404));
    }
<<<<<<< HEAD:api/api-super-admin/src/middleware/auth.middleware.ts
    
    

=======
>>>>>>> c0b9ac4d40b2ac85d9a0ae4d3a9100a378beefcb:api/api-super-admin/src/middleware/auth.ts
    req.id = isExist._id;
    return next();
  } catch (error: unknown) {
    if (error instanceof jsonwebtoken.TokenExpiredError) {
      next(new AppError("Reset expired Token. Please request a new code", 400));
    }
    return next(new AppError("Invalid Token", 400));
  }
};
export default auth;
