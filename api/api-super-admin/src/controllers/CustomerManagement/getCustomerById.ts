import {type Response, type NextFunction } from "express";
import { type AuthRequest } from "@/middleware/auth.middleware.js";
import { AppError,ObjectIDSchema,CustomerModel} from "@spark/lib-shared"


  
  export const getCustomerById=async (req: AuthRequest,res: Response,next: NextFunction) => {     
    const CustomerId = ObjectIDSchema.parse(req.params.id);

    const change = await CustomerModel.findById(CustomerId).select(['-password','-isVerified'])
    if(!change){
       return next(new AppError("Customer not found", 404));
    }
    
    res.status(200).json({ 
        state: "success",
        message:"Fetched customer successfully",
        customer:change
    });
  }