import { type NextFunction, type Response } from "express";
import { type AuthRequest } from "@/middleware/auth.js";
import {  ObjectIDSchema, ServicesCompanyModel,baseServiceSchema,AppError} from "@spark/lib-shared"
import { CompanyAdminModel} from "@spark/lib-admin"

//zod schema
const updateServiceSchema = baseServiceSchema.pick({
  pricePerHour:true,

}).partial()

export const updateService = async (req: AuthRequest, res: Response,next:NextFunction) => {
  const id = ObjectIDSchema.parse(req.params.id);
  const data = updateServiceSchema.parse(req.body)
  const admin = await CompanyAdminModel.findById(req.id);
  const check = await ServicesCompanyModel.findById(id)
  if(!check){
      return next(new AppError("Service not found ", 404));
  }

  if(!check.company.equals(admin?.companyId)){
    return next(new AppError("You can not modify a service that is not in your company", 403));
  }


  await ServicesCompanyModel.findByIdAndUpdate(id,{pricePerHour:data.pricePerHour},{new:true})

  res.status(200).json({
    state: "Success",
    message:"Updated Service price successfully",

  });
}