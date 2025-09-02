import { type Request,type Response,type NextFunction } from "express";
import { CustomerModel, CustomerInputSchema,comparePasswordWithHash, AppError } from "@spark/lib-shared";



const invalidLoginMessage = "Invalid Email Or Password";

//zod schema
export const LoginInputSchema = CustomerInputSchema.pick({
  email: true,
  password: true,
});



  export const login = async (req: Request, res: Response, next: NextFunction) => {
   
    const data = LoginInputSchema.parse(req.body);
    const user = await CustomerModel.findOne({ email: data.email });
    if (!user) {
      return next(new AppError(invalidLoginMessage, 409));
    }
    if (!user.isVerified) {
      return next(new AppError("User Need Verification", 500));
    }
    const validPassword = await comparePasswordWithHash({
       rawPassword: data.password, 
       hashedPassword: user.password
      });
    if (!validPassword) {
      return next(new AppError(invalidLoginMessage, 409));
    }
    const token = user.getJsonWebToken();
  res.status(200).json({ state: "success", message: "Login successfully", token: token });

  }