import {type Response, type NextFunction } from "express";
import { type AuthRequest } from "@/middleware/auth.middleware.js";
import { z } from "zod/v4"
import {CompanyModel, AppError,ObjectIDSchema} from "@spark/lib-shared"
import { CompanyAdminModel,RegionalAdminModel} from '@spark/lib-admin';

  
//zod schema
export const ChangeStatus = z.object({
  status: z.enum(["active", "blocked"])
});
  
  export const changeStatusAdminCompany=async (req: AuthRequest,res: Response,next: NextFunction) => {     

    const id = ObjectIDSchema.parse(req.params.id);
    const data = ChangeStatus.parse(req.body);
    const admin = await RegionalAdminModel.findById(req.id);
    const check = await CompanyAdminModel.findById(id);

      if(!check){
       return next(new AppError("AdminCompany not found", 404));
    }

    const company = await CompanyModel.findById(check.companyId);
    if(!company){
             return next(new AppError("Company not found", 404));
    }

    if(!company?.Region.equals(admin?.Region)){
            return next(new AppError("You can not modify a company Admin that is not in your Region", 403));
    }

    
    const change = await CompanyAdminModel.findByIdAndUpdate(id,{status:data.status},{new:true});

    
    res.status(200).json({ state: "success",
        message:"The Admin company has been successfully status changed ",
        status:change?.status
    });
  }