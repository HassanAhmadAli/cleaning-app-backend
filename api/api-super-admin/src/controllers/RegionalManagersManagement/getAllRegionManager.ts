import {type Response, type NextFunction } from "express";
import { type AuthRequest } from "@/middleware/auth.middleware.js";
import { AppError } from "@spark/lib-shared"
import { RegionalAdminModel} from '@spark/lib-admin';


 export const getAllRegionalManger =  async (req: AuthRequest,res: Response,next: NextFunction) => {

   const data = await RegionalAdminModel.find({}).populate('Region').select(['name','email','image','status']);
    if (data.length==0) {
      return next(new AppError("regionalManagers not found ", 404));
    }
    const count = await RegionalAdminModel.countDocuments();
    res.status(200).json({
      state: "success",
      message: "fetch All regionalMangers successfully",
      data:data,
      numberRegionManager:count
    });
  }