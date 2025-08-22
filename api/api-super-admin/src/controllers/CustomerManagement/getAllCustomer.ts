import {type Response } from "express";
import { type AuthRequest } from "@/middleware/auth.middleware.js";
import { CustomerModel} from "@spark/lib-shared"
import { paginate } from "@/utils/paginate.js";


 export const getAllCustomer =  async (req: AuthRequest,res: Response) => {
    const page = parseInt(req.query.page as string) ||1;
    const limit =parseInt(req.query.limit as string) ||10;
  
    const customer = await paginate({
        model:CustomerModel,
        page,
        limit,
        select:['name','email','image','status']
    }) ;
    res.status(200).json({
      state: "success",
      message: "customers have been brought",
      Customers:customer
    });
  }