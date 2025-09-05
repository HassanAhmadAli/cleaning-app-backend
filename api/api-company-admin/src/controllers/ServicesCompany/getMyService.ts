import { type NextFunction, type Response } from "express";
import { type AuthRequest } from "@/middleware/auth.js";
import {  ObjectIDSchema, ServicesCompanyModel,AppError} from "@spark/lib-shared"
import { CompanyAdminModel} from "@spark/lib-admin"


export const getMyService = async (req: AuthRequest, res: Response,next:NextFunction) => {
  const id = ObjectIDSchema.parse(req.id);

  const admin = await CompanyAdminModel.findById(id);
  const service = await ServicesCompanyModel.find({company:admin?.companyId}).populate('company','name catchPhrase')
  if(!service){
    return next(new AppError("Service not found ", 404));
  }
  res.status(200).json({
    state: "Success",
    message:"Fetch Service successfully",
    service:service
  });
}