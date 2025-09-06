import { type NextFunction, type Response } from "express";
import { type AuthRequest } from "@/middleware/auth.js";
import {  ObjectIDSchema, ServicesCompanyModel,AppError} from "@spark/lib-shared"
import { CompanyAdminModel} from "@spark/lib-admin"


export const getServiceById = async (req: AuthRequest, res: Response,next:NextFunction) => {
  const id = ObjectIDSchema.parse(req.params.id);

  const admin = await CompanyAdminModel.findById(req.id);
  const service = await ServicesCompanyModel.findOne({_id:id,company:admin?.companyId})
  if(!service){
    return next(new AppError("Service not found ", 404));
  }
  res.status(200).json({
    state: "Success",
    message:"Fetch Service successfully",
    service:service
  });
}