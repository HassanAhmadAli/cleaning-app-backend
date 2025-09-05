import { type NextFunction, type Response } from "express";
import { type AuthRequest } from "@/middleware/auth.js";
import {  ObjectIDSchema,Order,AppError} from "@spark/lib-shared"




export const deleteOrder = async (req: AuthRequest, res: Response,next:NextFunction) => {
  const orderId = ObjectIDSchema.parse(req.params.id);
  const check = await Order.findById(orderId)

  if(!check){
     return next(new AppError("Order not found", 404));
  }

  if(check.status !== "Pending"){
        return next(new AppError("You can not delete order ", 403));
  }
  
  await Order.findByIdAndDelete(orderId)

  res.status(200).json({
    state: "Success",
    message:"Deleted order successfully",
  

  });
}