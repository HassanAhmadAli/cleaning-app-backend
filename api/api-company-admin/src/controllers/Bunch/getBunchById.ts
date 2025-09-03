import { type NextFunction, type Response } from "express";
import { type AuthRequest } from "@/middleware/auth.js";
import {  ObjectIDSchema, BunchModel,AppError} from "@spark/lib-shared"
import { CompanyAdminModel} from "@spark/lib-admin"



export const getBunchById = async (req: AuthRequest, res: Response,next:NextFunction) => {
  const id = ObjectIDSchema.parse(req.params.id);
  const admin = await CompanyAdminModel.findById(req.id);
  const bunch = await BunchModel.findById(id).populate('companyId','name catchPhrase')
    if(!bunch){
        return next(new AppError("Bunch not found", 404));
    }
    if(!bunch.companyId.equals(admin?.companyId)){
      return next(new AppError("You can not fetch a bunch that is not in your company", 403));
    }
 

  res.status(200).json({
    state: "Success",
    message:"Fetched Bunch successfully",
    Bunch:bunch

  });
}