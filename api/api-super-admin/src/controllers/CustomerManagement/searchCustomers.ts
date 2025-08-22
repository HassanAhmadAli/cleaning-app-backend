import {type Response } from "express";
import { type AuthRequest } from "@/middleware/auth.middleware.js";
import { CustomerModel} from "@spark/lib-shared"
import { paginate } from "@/utils/paginate.js";


 export const searchCustomers =  async (req: AuthRequest,res: Response) => {
    const page = parseInt(req.query.page as string) ||1;
    const limit =parseInt(req.query.limit as string) ||10;
    const name = req.query.name as string;
    let filter:any = {}
    if(name){
        filter = {
            name:{$regex:name,$options:"i"}
        }
    }

    const customer = await paginate({
        model:CustomerModel,
        filter,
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