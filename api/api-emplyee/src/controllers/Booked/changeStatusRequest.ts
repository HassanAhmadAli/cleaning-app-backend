import { type NextFunction, type Response } from "express";
import { z } from "zod/v4"
import { type AuthRequest } from "@/middleware/auth.js";
import {  ObjectIDSchema,OrderEmployeModel,AppError, Order} from "@spark/lib-shared"




export const changeSchema = z.object({

    status: z.enum(["in_progress","completed"]),
   
} as const);

export const changeStatusRequest = async (req: AuthRequest, res: Response,next:NextFunction) => {
  const id = ObjectIDSchema.parse(req.params.id);
  const empId  = ObjectIDSchema.parse(req.id);
  const data = changeSchema.parse(req.body);
  
  const myOrder = await OrderEmployeModel.findById(id)
  if(!myOrder){
           return next(new AppError("Request-Order not found", 404));
  }

  const employ = myOrder.employeeIds.find(e=>e.employe.equals(empId))

  if(!employ){
         return next(new AppError("Employee not found in Request", 404));
  }
  
 employ.status = data.status
 await myOrder.save()
 const allComplete = myOrder.employeeIds.every(e=>e.status === "completed")

 if(allComplete){
  await Order.findByIdAndUpdate(myOrder.order,{status:"Finished"},{new:true})
 }
  
  res.status(200).json({
    state: "Success",
    message:" Update Request status to ",
    status:data.status

  });
}