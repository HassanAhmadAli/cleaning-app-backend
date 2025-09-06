import { type NextFunction, type Response } from "express";
import { type AuthRequest } from "@/middleware/auth.js";
import {  ObjectIDSchema,EmployeeModel,paginate} from "@spark/lib-shared"
import { CompanyAdminModel} from "@spark/lib-admin"



export const getMyEmployee = async (req: AuthRequest, res: Response,_next:NextFunction) => {
  const id = ObjectIDSchema.parse(req.id);
  const page = parseInt(req.query.page as string) || 1;
  const limit = parseInt(req.query.limit as string) || 10;

  const admin = await CompanyAdminModel.findById(id);

  
    const myOrder = await paginate({
      model: EmployeeModel,
      filter: {companyId:admin?.companyId,statusWork:"Available",statusAccount:"active"},
      page,
      limit,
      select:['name','email','image','statusWork','statusAccount']
     
    });

  res.status(200).json({
    state: "Success",
    message:"Fetched Employees Orders successfully",
    Employees:myOrder

  });
}