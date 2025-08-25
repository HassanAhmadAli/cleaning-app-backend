import {type Response, type NextFunction } from "express";
import { type AuthRequest } from "@/middleware/auth.middleware.js";
import { RegionalAdminModel} from '@spark/lib-admin';
import { AppError,ObjectIDSchema,ComplaintsCompanyInputSchema,complaintsCompanyModel,CompanyModel} from "@spark/lib-shared"


  
//zod schema
export const ChangeStatus = ComplaintsCompanyInputSchema.pick({
  status:true
})
  
  export const changeStatusComplaints=async (req: AuthRequest,res: Response,next: NextFunction) => {     
    const id = ObjectIDSchema.parse(req.params.id);
    const data = ChangeStatus.parse(req.body);
    const admin = await RegionalAdminModel.findById(req.id);
    const check = await complaintsCompanyModel.findById(id);
        if(!check){
       return next(new AppError("Complaint not found", 404));
    }
    const isExist = await CompanyModel.findById(check?.companyId);
    
    if(!isExist?.Region.equals(admin?.Region)){
            return next(new AppError("You can not modify a complaints that is not in your Region", 403));
    }
    const change = await complaintsCompanyModel.findByIdAndUpdate(id,{status:data.status},{new:true});

    
    res.status(200).json({
       state: "success",
        message:"The Complaint has been successfully status changed ",
        data:change?.status
    });
  }