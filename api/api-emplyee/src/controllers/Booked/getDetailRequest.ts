import { type NextFunction, type Response } from "express";
import { type AuthRequest } from "@/middleware/auth.js";
import {  ObjectIDSchema,OrderEmployeModel,AppError} from "@spark/lib-shared"




export const getDetailRequest = async (req: AuthRequest, res: Response,next:NextFunction) => {
  const id = ObjectIDSchema.parse(req.params.id);
  const empId  = ObjectIDSchema.parse(req.id);
  
  const myOrder = await OrderEmployeModel.findById(id)
  if(!myOrder){
           return next(new AppError("Request-Order not found", 404));
  }

  const employ = myOrder.employeeIds.find(e=>e.employe.equals(empId))

  if(!employ){
         return next(new AppError("Employee not found in Request", 404));
  }
  

  res.status(200).json({
    state: "Success",
    message:"Fetched My Request successfully",
    Requests:{
      Order:myOrder.order,
      status:employ.status,
      
    }

  });
}