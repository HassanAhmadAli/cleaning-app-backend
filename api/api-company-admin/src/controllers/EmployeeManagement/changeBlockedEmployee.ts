import { type NextFunction, type Response } from "express";
import { type AuthRequest } from "@/middleware/auth.js";
import { z } from "zod/v4"
import {  ObjectIDSchema, EmployeeModel,AppError} from "@spark/lib-shared"
import { CompanyAdminModel} from "@spark/lib-admin"

//zod schema
export const RequestBodyParser = z.object({
  statusAccount: z.enum(["active", "blocked"])
});
export const changeBlockedEmployee = async (req: AuthRequest, res: Response,next:NextFunction) => {
  const id = ObjectIDSchema.parse(req.params.id);
  const data = RequestBodyParser.parse(req.body)
  const admin = await CompanyAdminModel.findById(req.id);
  const check = await EmployeeModel.findById(id)
  if(!check){
      return next(new AppError("Employee not found", 404));
  }

  if(!admin?.companyId.equals(check.companyId)){
    return next(new AppError("You can not modify a employee status that is not in your company", 403));
  }

  const edit = await EmployeeModel.findByIdAndUpdate(id,{statusAccount:data.statusAccount},{new:true})

  res.status(200).json({
    state: "Success",
    message:"Update Employee status successfully",
    employee_status:edit?.statusAccount

  });
}