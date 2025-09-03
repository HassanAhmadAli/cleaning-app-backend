import { type Response } from "express";
import { type AuthRequest } from "@/middleware/auth.js";

import {  ObjectIDSchema, EmployeeModel} from "@spark/lib-shared"
import { CompanyAdminModel} from "@spark/lib-admin"

export const getCountEmployee = async (req: AuthRequest, res: Response) => {


  const id = ObjectIDSchema.parse(req.id);
  const admin = await CompanyAdminModel.findById(id);
  
  const counter = await EmployeeModel.countDocuments({companyId:admin?.companyId})

  res.status(200).json({
    state: "success",
    message: "fetch  Employee Number successfully",
    EmployeeNumber: counter
  });
}