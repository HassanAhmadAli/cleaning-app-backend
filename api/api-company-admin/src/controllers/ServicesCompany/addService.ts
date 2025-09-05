import { type NextFunction, type Response } from "express";
import { type AuthRequest } from "@/middleware/auth.js";
import {  ObjectIDSchema, ServicesCompanyModel,baseServiceSchema,AppError} from "@spark/lib-shared"
import { CompanyAdminModel} from "@spark/lib-admin"




export const addService = async (req: AuthRequest, res: Response,next:NextFunction) => {
  const id = ObjectIDSchema.parse(req.id);
  const data = baseServiceSchema.parse(req.body)
  const admin = await CompanyAdminModel.findById(id);
  const check = await ServicesCompanyModel.findOne({company:admin?.companyId});
  if(check){
      return next(new AppError("You can not add service agien", 403));
  }


  const infoService = new ServicesCompanyModel({
    category:data.category,
    pricePerHour:data.pricePerHour,
    company:admin?.companyId
  })

  await infoService.save()

  res.status(201).json({
    state: "Success",
    message:"Added Service successfully",

  });
}