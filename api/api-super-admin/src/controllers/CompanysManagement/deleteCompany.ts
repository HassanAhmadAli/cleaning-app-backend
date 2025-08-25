import {type Response, type NextFunction } from "express";
import { type AuthRequest } from "@/middleware/auth.middleware.js";
import { AppError,ObjectIDSchema,CompanyModel,EmployeeModel} from "@spark/lib-shared"
import { CompanyAdminModel} from '@spark/lib-admin';

  export const deleteCompany=async (req: AuthRequest,res: Response,next: NextFunction) => {     
    const companyId = ObjectIDSchema.parse(req.params.id);

    const change = await CompanyModel.findByIdAndDelete(companyId)
    if(!change){
       return next(new AppError("Company not found", 404));
    }
    await CompanyAdminModel.deleteOne({companyId:companyId})
    await EmployeeModel.deleteMany({companyId:companyId})
    
    res.status(200).json({ 
        state: "success",
        message:"Deleted Company successfully",
    });
  }