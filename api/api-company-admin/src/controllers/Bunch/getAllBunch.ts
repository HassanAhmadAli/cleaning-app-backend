import { type NextFunction, type Response } from "express";
import { type AuthRequest } from "@/middleware/auth.js";
import {  ObjectIDSchema, BunchModel,AppError} from "@spark/lib-shared"
import { CompanyAdminModel} from "@spark/lib-admin"



export const getAllBunch = async (req: AuthRequest, res: Response,next:NextFunction) => {
  const id = ObjectIDSchema.parse(req.id);
  const admin = await CompanyAdminModel.findById(id);
  const bunch = await BunchModel.find({companyId:admin?.companyId}).select('-__v')
 if(bunch.length == 0){
        return next(new AppError("Bunch not found", 404));
 }

  res.status(200).json({
    state: "Success",
    message:"Fetched Bunches successfully",
    Bunches:bunch,
    counter:bunch.length

  });
}