import {type Response } from "express";
import { type AuthRequest } from "@/middleware/auth.middleware.js";
import { paginate } from "@/utils/paginate.js";
import { CompanyModel} from '@spark/lib-shared';


 export const getAllCompanys =  async (req: AuthRequest,res: Response) => {

 const page = parseInt(req.query.page as string) ||1;
 const limit =parseInt(req.query.limit as string) ||10;
    

    const company = await paginate({
        model:CompanyModel,
        page,
        limit,
        populate:'Region'

    }) ;
    res.status(200).json({
      state: "success",
      message: "fetch  Companys successfully",
      Companys:company
    });
  }