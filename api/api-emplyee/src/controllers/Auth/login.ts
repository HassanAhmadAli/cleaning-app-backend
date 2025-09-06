import { type Request, type Response, type NextFunction } from "express";
import { z } from "zod/v4"
import {
  comparePasswordWithHash,
  EmployeeModel,
  EmplyeeInputSchema,
  AppError,

} from "@spark/lib-shared"
const invalidLoginMessage = "Invalid Email Or Password";

//zod schema
export const LoginInputSchema = EmplyeeInputSchema.pick({
  email: true,
  password: true,
}).extend({
  tokenFer:z.string()
});

export const login = async (req: Request, res: Response, next: NextFunction) => {

  const { email, password,tokenFer } = LoginInputSchema.parse(req.body);
 
 
  const employe = await EmployeeModel.findOne({ email });
  if (!employe) {
    return next(new AppError(invalidLoginMessage, 409));
  }
  
  
  const validPassword = await comparePasswordWithHash(
    { rawPassword: password, hashedPassword: employe.password }
  );


  
  if (!validPassword) {
    return next(new AppError(invalidLoginMessage, 409));
  }
  if (employe.statusAccount == 'blocked') {
    return next(new AppError("Your account is banned", 403));

  }
  const token = employe.getJsonWebToken()
  await EmployeeModel.findOneAndUpdate({email:email},{TokenFer:tokenFer},{new:true})
  
  res.status(200).json({ state: "success", message: "Login successfully", token: token });
}