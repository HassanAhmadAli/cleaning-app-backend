import { type NextFunction, type Response } from "express";
import { type AuthRequest } from "@/middleware/auth.js";
import {  ObjectIDSchema,OrderEmployeModel,AppError,Order} from "@spark/lib-shared"




export const getOrder = async (req: AuthRequest, res: Response,next:NextFunction) => {
  const id = ObjectIDSchema.parse(req.params.id);

  
  const myOrder = await OrderEmployeModel.findOne({order:id})
  if(!myOrder){
           return next(new AppError("Request-Order not found", 404));
  }

  const ifnoOrder = await Order.findById(id).populate('bunch customer service','name email title description pricePerHour').select('-status')


  res.status(200).json({
    state: "Success",
    message:"Fetched My Request successfully",
    orderDetails:ifnoOrder

  });
}