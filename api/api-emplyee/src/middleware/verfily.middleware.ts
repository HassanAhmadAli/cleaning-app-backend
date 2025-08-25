import { type Request, type Response, type NextFunction } from "express";
import { env, AppError, ObjectIDSchema,EmployeeModel } from "@spark/lib-shared"
import jsonwebtoken from "jsonwebtoken";
import _ from "lodash";
import { z } from "zod/v4";



export interface AuthRequest extends Request {
  id?: unknown;

}

const verfily = async (req: AuthRequest, _res: Response, next: NextFunction) => {
  const authorizationHeader = req.header("authorization");
  if (!authorizationHeader?.startsWith("Bearer ")) {
    next(new AppError("Access Denied. No token provided.", 401));
    return;
  }

  try {
    const token = authorizationHeader.split(" ")[1];

    if (!token) {
      return next(new AppError("Access Denied. No token provided.", 401));
    }

    const decoded = jsonwebtoken.verify(token, env.jwtPrivateKey);

    const _id = z.object({ _id: ObjectIDSchema }).parse(decoded)

    const isExist = await EmployeeModel.findById(_id);
    if (!isExist) {
      return next(new AppError("Employee is not found ", 404));
    }
    if(isExist.statusAccount =='blocked'){
      return next(new AppError("You cannot access to this action", 403));
    }

    req.id = isExist._id;

    next();
  } catch (error:unknown) {
    if(error instanceof jsonwebtoken.TokenExpiredError){
          next(new AppError("Reset expired Token. Please request a new code", 400));
   }
    next(new AppError("Invalid Token", 400));
  }
};

export default verfily;
