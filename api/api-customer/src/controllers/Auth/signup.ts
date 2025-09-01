import { type Request,type Response,type NextFunction } from "express";
import { CustomerModel, CustomerInputSchema, hashPassword, AppError } from "@spark/lib-shared";
import _ from "lodash";


 export const signup = async (req: Request, res: Response, next: NextFunction) => {
    const data = CustomerInputSchema.parse(req.body);
    const isEixst = await CustomerModel.findOne({email:data.email})
    if(isEixst){
       return next(new AppError("Customer already exists", 409));
    }
    const user = new CustomerModel({
      ..._.omit(data, ["password"]),
      password: await hashPassword({rawPassword:data.password}),
    });
    await user.save();
  
    
    await user.setVerificationPin();
   await user.sendVerificationEmail();


    res.status(201).json({
        status:"success", 
        message: "you need to confirm your email", });
  }

