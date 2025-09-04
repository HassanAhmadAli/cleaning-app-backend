import { type NextFunction, type Response } from "express";
import { type AuthRequest } from "@/middleware/auth.js";
import _ from "lodash";
import {  ObjectIDSchema, EmployeeModel,EmplyeeInputSchema,CompanyModel,AppError,hashPassword} from "@spark/lib-shared"
import { CompanyAdminModel} from "@spark/lib-admin"

//zod schema
const addEmployeeSchema = EmplyeeInputSchema.pick({
    name:true,
    email:true,
    password:true
})
export const addEmployee = async (req: AuthRequest, res: Response,next:NextFunction) => {
  const id = ObjectIDSchema.parse(req.id);
  const data = addEmployeeSchema.parse(req.body)
  const admin = await CompanyAdminModel.findById(id);
  const company = await CompanyModel.findById(admin?.companyId);
  if(!company){
      return next(new AppError("Company not found", 404));
  }

  const isEixst = await EmployeeModel.findOne({email:data.email})
  if(isEixst){
    return next(new AppError("email already exists", 409));
  }
  const employee = new EmployeeModel({
    ..._.omit(data, ["password"]),
    password: await hashPassword({ rawPassword: data.password }),
    companyId:admin?.companyId,
    isVerified:true
  })

  await employee.save()

  res.status(201).json({
    state: "Success",
    message:"Added Employee successfully",

  });
}