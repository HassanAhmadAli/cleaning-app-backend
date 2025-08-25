import {type Response,type NextFunction } from "express";
import { type AuthRequest } from "@/middleware/auth.middleware.js";
import { RegionModel} from '@spark/lib-admin';
import { AppError } from "@spark/lib-shared"

 export const getRegion =  async (_req: AuthRequest,res: Response,next:NextFunction) => {

   const data = await RegionModel.find({})
    if (data.length==0) {
         return next(new AppError("Region not found ", 404));
    } 
    const count = await RegionModel.countDocuments()
    res.status(200).json({
      state: "success",
      message: "fetch All Region successfully",
      Region:data,
      RegionNumber:count

    });
  }