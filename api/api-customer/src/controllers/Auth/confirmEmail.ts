import { type Request,type Response,type NextFunction } from "express";
import { CustomerModel , AppError  } from "@spark/lib-shared";

import { z } from "zod/v4";


//zod schema

const ConfirmDataInput = z.object({
  email: z.email(),
  pin: z.number(),
});

 export const confirmEmail =  async (req: Request, res: Response, next: NextFunction) => {
    const data = ConfirmDataInput.parse(req.body);
    const user = await CustomerModel.findOne({
      email: data.email,
    })
    if (!user) {
      return next(new AppError("Customer Does Not Exist", 404));
    }

    if (!user.verificationPin?.pin) {
      return next(new AppError("No verification PIN found", 400));
    }
    if (user.verificationPin.pin !== data.pin) {
      return next(new AppError("Verification PIN Incorrect", 400));
    }
    const now = new Date(Date.now());
    const expiryDate = user.verificationPin.expiresAt;
    if (!expiryDate || now > expiryDate) {
      return next(new AppError("Verification PIN has expired", 401));
    }
    user.verificationPin.pin = null;
    user.verificationPin.expiresAt = null;
    user.isVerified = true;
    await user.save();
    const token = user.getJsonWebToken()
    res.status(200).json({
       status:"success", 
       message: "User Verified Successfully",
      token:token });
  
  }



