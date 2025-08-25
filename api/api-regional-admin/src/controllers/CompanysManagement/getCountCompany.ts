import {type Response } from "express";
import { type AuthRequest } from "@/middleware/auth.middleware.js";
import { CompanyModel} from "@spark/lib-shared"
import { RegionalAdminModel} from '@spark/lib-admin';


 export const getCountCompany =  async (req: AuthRequest,res: Response) => {
    const admin  = await RegionalAdminModel.findById(req.id);
    const count = await CompanyModel.countDocuments({Region:admin?.Region});
    res.status(200).json({
      state: "success",
      message: "A number of Companys have been brought",
      numberCompany:count
    });
  }