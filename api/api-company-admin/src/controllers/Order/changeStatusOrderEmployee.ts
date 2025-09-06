import { type NextFunction, type Response } from "express";
import { type AuthRequest } from "@/middleware/auth.js";
import {  Order,ObjectIDSchema, OrderEmployeModel,orderEmployeeInputSchema,AppError,ServicesCompanyModel} from "@spark/lib-shared"
import { CompanyAdminModel} from "@spark/lib-admin"

//zod schema
const changeSchema = orderEmployeeInputSchema.pick({
    status:true
})


export const changeStatusOrderEmployee = async (req: AuthRequest, res: Response,next:NextFunction) => {
  const id = ObjectIDSchema.parse(req.params.id);
  const data = changeSchema.parse(req.body)
  const admin = await CompanyAdminModel.findById(req.id);
  const isExist = await OrderEmployeModel.findById(id)
  if(!isExist){
          return next(new AppError("There is no request to add employees to a order", 404));
  }
  const orders = await Order.findById(isExist.order);
  if(!orders){
      return next(new AppError("Order not found", 404));
  }
  const check = await ServicesCompanyModel.findById(orders.service)
  if(!check?.company.equals(admin?.companyId)){
       return next(new AppError("You can not use a order that is not in your company", 403)); 
  }
    if(isExist.status !== "Pending"){
           return next(new AppError("You can not change status", 403));
  }
  data.status == "Failed"
    ? await OrderEmployeModel.findByIdAndDelete(id)
    : await OrderEmployeModel.findByIdAndUpdate(id,{status:data.status},{new:true})

  res.status(200).json({
    state: "Success",
    message:"The status of a request has been changed to",
    status:data.status

  });
}