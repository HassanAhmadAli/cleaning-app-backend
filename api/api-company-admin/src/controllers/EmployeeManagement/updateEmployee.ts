import { type NextFunction, type Response } from "express";
import { type AuthRequest } from "@/middleware/auth.js";
import {  ObjectIDSchema, EmployeeModel,EmplyeeInputSchema,AppError,hashPassword} from "@spark/lib-shared"
import { CompanyAdminModel} from "@spark/lib-admin"

//zod schema
const updateEmployeeSchema = EmplyeeInputSchema.pick({
    name:true,
    email:true,
    password:true
}).partial()
export const updateEmployee = async (req: AuthRequest, res: Response,next:NextFunction) => {
  const id = ObjectIDSchema.parse(req.params.id);
  const data = updateEmployeeSchema.parse(req.body)
  const admin = await CompanyAdminModel.findById(req.id);
  const check = await EmployeeModel.findById(id)
  if(!check){
      return next(new AppError("Employee not found", 404));
  }

  if(!admin?.companyId.equals(check.companyId)){
    return next(new AppError("You can not modify a employee that is not in your company", 403));
  }
  const testing = await EmployeeModel.findOne({email:data.email})
    if(testing){
      return next(new AppError("email already exists", 409));
  }
  const edit =
    data.password
   ? await EmployeeModel.findByIdAndUpdate(id,{name:data.name,email:data.email,password:await hashPassword({rawPassword:data?.password })},{new:true}).select(['-password','-__v'])
   : await EmployeeModel.findByIdAndUpdate(id,{name:data.name,email:data.email},{new:true}).select(['-password','-__v'])

  res.status(200).json({
    state: "Success",
    message:"Update Employee successfully",
    employee:edit

  });
}