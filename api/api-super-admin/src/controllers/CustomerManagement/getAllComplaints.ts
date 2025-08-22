import {type Response } from "express";
import { type AuthRequest } from "@/middleware/auth.middleware.js";
import { complaintsCustomerModel} from "@spark/lib-shared"
import { paginate } from "@/utils/paginate.js";


 export const getAllComplaints =  async (req: AuthRequest,res: Response) => {
    const page = parseInt(req.query.page as string) ||1;
    const limit =parseInt(req.query.limit as string) ||10;
    

    const complaint = await paginate({
        model:complaintsCustomerModel,
        page,
        limit,
        populate:['customerId company','name email name']
    }) ;
    res.status(200).json({
      state: "success",
      message: "Customer complaints have been brought",
      CustomerComplaints:complaint
    });
  }