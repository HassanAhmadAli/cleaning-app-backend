import {type Response, type NextFunction } from "express";
import { type AuthRequest } from "@/middleware/auth.middleware.js";
import { AppError,ObjectIDSchema } from "@spark/lib-shared"
import {RegionalAdminModel} from "@spark/lib-admin";
  
  export const getRegionalManagerById= async (req: AuthRequest,res: Response,next: NextFunction) => {
    const id = ObjectIDSchema.parse(req.params.id);
    const data = await RegionalAdminModel.findById(id).populate({path:'Region',select:'name'}).select(['name','email','image','status']);;
    if (!data) {
      return next(new AppError("regionalManager not found ", 404));
    }

    res.status(200).json({
      state: "success",
      message: "fetch regionalManger successfully",
      detail:data ,
    });
  }