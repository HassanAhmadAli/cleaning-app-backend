import {type Response } from "express";
import { type AuthRequest } from "@/middleware/auth.middleware.js";
import { CustomerModel} from "@spark/lib-shared"


 export const getCountCustomer =  async (_req: AuthRequest,res: Response) => {
    const count = await CustomerModel.countDocuments();
    res.status(200).json({
      state: "success",
      message: "A number of customer have been brought",
      numberCustomer:count
    });
  }