import { type Response } from "express";
import { type AuthRequest } from "@/middleware/auth.js";
import { paginate } from "@spark/lib-shared"
import {  ObjectIDSchema, EmployeeModel} from "@spark/lib-shared"
import { CompanyAdminModel} from "@spark/lib-admin"

export const getAllEmployee = async (req: AuthRequest, res: Response) => {

  const page = parseInt(req.query.page as string) || 1;
  const limit = parseInt(req.query.limit as string) || 10;
  const id = ObjectIDSchema.parse(req.id);
  const admin = await CompanyAdminModel.findById(id);

  

  const employee = await paginate({
    model: EmployeeModel,
    filter: {companyId:admin?.companyId},
    page,
    limit,
    select:['-password','-__v'],
    populate:'companyId',
    selPopulate:'name catchPhrase'
   

  });
  res.status(200).json({
    state: "success",
    message: "fetch  Employee successfully",
    Employee: employee
  });
}