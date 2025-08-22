import {type Response } from "express";
import { type AuthRequest } from "@/middleware/auth.middleware.js";
import { CompanyModel} from "@spark/lib-shared"


 export const getCountCompany =  async (_req: AuthRequest,res: Response) => {
    const count = await CompanyModel.countDocuments();
    res.status(200).json({
      state: "success",
      message: "A number of Companys have been brought",
      numberCompany:count
    });
  }