import {type Response, type NextFunction } from "express";
import { type AuthRequest } from "@/middleware/auth.middleware.js";
import { z } from "zod/v4"
import { AppError,ObjectIDSchema} from "@spark/lib-shared"
import { CompanyAdminModel} from '@spark/lib-admin';

  
//zod schema
export const ChangeStatus = z.object({
  status: z.enum(["active", "blocked"])
});
  
  export const changeStatusAdminCompany=async (req: AuthRequest,res: Response,next: NextFunction) => {     
    const id = ObjectIDSchema.parse(req.params.id);
    const data = ChangeStatus.parse(req.body);
    const change = await CompanyAdminModel.findByIdAndUpdate(id,{status:data.status},{new:true});
    if(!change){
       return next(new AppError("AdminCompany not found", 404));
    }
    
    res.status(200).json({ state: "success",
        message:"The Admin company has been successfully status changed ",
        status:change?.status
    });
  }