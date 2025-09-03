import { type NextFunction, type Response } from "express";
import { type AuthRequest } from "@/middleware/auth.js";
import {  ObjectIDSchema, EmployeeModel,AppError} from "@spark/lib-shared"
import { CompanyAdminModel} from "@spark/lib-admin"


export const deleteEmployee = async (req: AuthRequest, res: Response,next:NextFunction) => {
  const id = ObjectIDSchema.parse(req.params.id);

  const admin = await CompanyAdminModel.findById(req.id);
  const check = await EmployeeModel.findById(id)
  if(!check){
      return next(new AppError("Employee not found", 404));
  }

  if(!admin?.companyId.equals(check.companyId)){
    return next(new AppError("You can not deleted a employee that is not in your company", 403));
  }

   await EmployeeModel.findByIdAndDelete(id)

  res.status(200).json({
    state: "Success",
    message:"Deleted Employee successfully",
    

  });
}