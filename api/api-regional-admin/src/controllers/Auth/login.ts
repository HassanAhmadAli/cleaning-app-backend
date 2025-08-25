import { type Request, type Response, type NextFunction } from "express";
import {RegionalAdminModel,RegionalAdminInputSchema} from "@spark/lib-admin"
import { comparePasswordWithHash, AppError } from "@spark/lib-shared"
const invalidLoginMessage = "Invalid Email Or Password";

//zod schema
export const LoginInputSchema = RegionalAdminInputSchema.pick({
  email: true,
  password: true,
});

export const login = async (req: Request, res: Response, next: NextFunction) => {

  const { email, password } = LoginInputSchema.parse(req.body);
  const Regionadmin = await RegionalAdminModel.findOne({ email });
  if (!Regionadmin) {
    return next(new AppError(invalidLoginMessage, 409));
  }
  const validPassword = await comparePasswordWithHash(
    { rawPassword: password, hashedPassword: Regionadmin.password }
  );
  if (!validPassword) {
    return next(new AppError(invalidLoginMessage, 409));
  }
    if(Regionadmin.status == 'blocked'){
       return next(new AppError("Your account is banned", 403));

  }
  const token = Regionadmin.getJsonWebToken()
  res.status(200).json({ state: "success", message: "Login successfully", token: token });
}