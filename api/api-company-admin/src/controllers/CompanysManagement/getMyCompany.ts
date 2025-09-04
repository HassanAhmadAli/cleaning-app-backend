import { type Response,type NextFunction } from "express";
import { type AuthRequest } from "@/middleware/auth.js";
import {  ObjectIDSchema,AppError } from "@spark/lib-shared"
import { CompanyModel} from "@spark/lib-shared"
import { CompanyAdminModel} from "@spark/lib-admin"


export const getMyCompany = async (req: AuthRequest, res: Response,next:NextFunction) => {
  const id = ObjectIDSchema.parse(req.id);
  const admin = await CompanyAdminModel.findById(id);
  const myCompany = await CompanyModel.findById(admin?.companyId).populate('Region','name');
  if(!myCompany){
      return next(new AppError("Company not found", 404));
  }

  res.status(200).json({
    state: "Success",
    message: "Your company information has been successfully brought in",
    data: myCompany,
  });
}