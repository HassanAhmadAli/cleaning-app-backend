import {type Response, type NextFunction } from "express";
import { type AuthRequest } from "@/middleware/auth.middleware.js";
import { AppError,ObjectIDSchema } from "@spark/lib-shared"
import {RegionalAdminModel,CompanyAdminModel} from "@spark/lib-admin";
  
  export const delRegionalManager = async (req: AuthRequest,res: Response,next: NextFunction) => {
    const id = ObjectIDSchema.parse(req.params.id);
    const test_company = await CompanyAdminModel.findOne({regionalManager:id});
     if (test_company) {
      return next(new AppError("you can not delete a manager,you must change him", 400));
    }    
    const regional = await RegionalAdminModel.findByIdAndDelete(id);
    if (!regional) {
      return next(new AppError("regionalManager not found ", 404));
    }
     res
      .status(200)
      .json({ state: "success", message: "deleted regionalManger successfully" });
  }