import { type NextFunction, type Response } from "express";
import { type AuthRequest } from "@/middleware/auth.js";
import { ObjectIDSchema,Order,AppError} from "@spark/lib-shared"




export const getOrderById = async (req: AuthRequest, res: Response,next:NextFunction) => {
  const orderId = ObjectIDSchema.parse(req.params.id);


  const check = await Order.findById(orderId).populate('service customer bunch','name email title category')
  if(!check){
      return next(new AppError("Order not found", 404));
  }


  res.status(200).json({
    state: "Success",
    message:"Fetch Orders successfully",
    order:check
  });
}