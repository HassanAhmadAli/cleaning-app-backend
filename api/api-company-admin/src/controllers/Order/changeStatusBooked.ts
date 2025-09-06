import { type NextFunction, type Response } from "express";
import { type AuthRequest } from "@/middleware/auth.js";
import {  Order,ObjectIDSchema,AppError,ServicesCompanyModel} from "@spark/lib-shared"
import { z } from "zod/v4"
import { CompanyAdminModel} from "@spark/lib-admin"

//zod schema
const changeSchema = z.object({
    status: z.enum( ["Active", "Failed"]),
  })


export const changeStatusBooked = async (req: AuthRequest, res: Response,next:NextFunction) => {
  const id = ObjectIDSchema.parse(req.params.id);
  const data = changeSchema.parse(req.body)
  const admin = await CompanyAdminModel.findById(req.id);
  const orders = await Order.findById(id);

  if(!orders){
      return next(new AppError("Order not found", 404));
  }
  const check = await ServicesCompanyModel.findById(orders.service)
  if(!check?.company.equals(admin?.companyId)){
       return next(new AppError("You can not use a order that is not in your company", 403)); 
  }

    await Order.findByIdAndUpdate(id,{status:data.status},{new:true})

  res.status(200).json({
    state: "Success",
    message:"The status of a order has been changed to",
    status:data.status

  });
}