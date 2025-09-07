import { type NextFunction, type Response } from "express";
import { type AuthRequest } from "@/middleware/auth.js";
import {  ObjectIDSchema,OrderEmployeModel,paginate} from "@spark/lib-shared"




export const getMyRequest = async (req: AuthRequest, res: Response,_next:NextFunction) => {
  const id = ObjectIDSchema.parse(req.id);
  const page = parseInt(req.query.page as string) || 1;
  const limit = parseInt(req.query.limit as string) || 10;

 

  
    const myOrder = await paginate({
      model: OrderEmployeModel,
      filter: {'employeeIds.employe':id},
      page,
      limit,
      select:['-employeeIds','-status'],
      populate:'order',
      selPopulate:' customerAddress orderDate'

     
    });


  res.status(200).json({
    state: "Success",
    message:"Fetched My Requests successfully",
    Requests:myOrder

  });
}