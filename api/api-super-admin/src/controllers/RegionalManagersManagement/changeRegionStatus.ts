import {type Response,type NextFunction } from "express";
import { type AuthRequest } from "@/middleware/auth.middleware.js";
import { z } from "zod/v4"
import { RegionModel,RegionalAdminModel,CompanyAdminModel} from '@spark/lib-admin';
import { AppError,ObjectIDSchema,CompanyModel } from "@spark/lib-shared"

  
//zod schema
export const ChangeStatus = z.object({
  status: z.enum(["active", "blocked"])
});
  
 export const changeRegionStatus =  async (req: AuthRequest,res: Response,next:NextFunction) => {
      const RegionId = ObjectIDSchema.parse(req.params.id);
      const data = ChangeStatus.parse(req.body);
      const check = await RegionModel.findById(RegionId);
      if(!check){
            return next(new AppError("Region not found", 404));
      }

      await RegionalAdminModel.updateMany({Region:RegionId},{status:data.status})
      const companies = await CompanyModel.find({Region:RegionId}).select('_id');
      const companyIds  = companies.map(c=>c._id);
      await CompanyAdminModel.updateMany({companyId:{$in:companyIds}},{status:data.status})

    res.status(200).json({
      state: "success",
      message: `Region and all related managers have been ${data.status}`,



    });
  }