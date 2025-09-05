import { type NextFunction, type Response } from "express";
import { type AuthRequest } from "@/middleware/auth.js";
import {ObjectIDSchema, BunchModel,ServicesCompanyModel,AppError} from "@spark/lib-shared"




export const getBunchByIdService = async (req: AuthRequest, res: Response,next:NextFunction) => {

  const serviceId =ObjectIDSchema.parse(req.params.id)

  const check = await ServicesCompanyModel.findById(serviceId)
  if(!check){
         return next(new AppError("Service not found", 404));
  }
 
  const infoBunch = await BunchModel.find({companyId:check?.company})


  res.status(200).json({
    state: "Success",
    message:"Fetch Bunches successfully",
    Bunches:infoBunch
  });
}