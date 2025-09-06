import { type NextFunction, type Response } from "express";
import { type AuthRequest } from "@/middleware/auth.js";
import {  Order,ObjectIDSchema, OrderEmployeModel,orderEmployeeInputSchema,AppError,ServicesCompanyModel,EmployeeModel} from "@spark/lib-shared"
import { CompanyAdminModel} from "@spark/lib-admin"

//zod schema
const changeSchema = orderEmployeeInputSchema.pick({
    employeeIds:true
})


export const updateOrderEmployee = async (req: AuthRequest, res: Response,next:NextFunction) => {
  const id = ObjectIDSchema.parse(req.params.id);
  const data = changeSchema.parse(req.body)
  const admin = await CompanyAdminModel.findById(req.id);
  const isExist = await OrderEmployeModel.findById(id)
  if(!isExist){
          return next(new AppError("There is no request to add employees to a order", 404));
  }
  if(isExist.status !== "Pending"){
           return next(new AppError("You can not change status", 403));
  }
  const orders = await Order.findById(isExist.order);
  if(!orders){
      return next(new AppError("Order not found", 404));
  }
  const check = await ServicesCompanyModel.findById(orders.service)
  if(!check?.company.equals(admin?.companyId)){
       return next(new AppError("You can not use a order that is not in your company", 403)); 
  }
    if(orders.numberOfWorkders !== data.employeeIds.length){
        return next(new AppError(`You must send a request to ${orders.numberOfWorkders} employees`, 400));
  }
    const employees = await EmployeeModel.find({_id:{ $in: data.employeeIds},statusWork:"Available",companyId:admin?.companyId}).select('_id')
    if(employees.length !== data.employeeIds.length){
          return next(new AppError("invalid input employee Ids", 400)); 
    }
  
  const edit = await OrderEmployeModel.findByIdAndUpdate(id,{employeeIds:data.employeeIds.map(c=>({employe:c}))},{new:true})

  res.status(200).json({
    state: "Success",
    message:"Employee changed request successfully",
    requestOrder:edit

  });
}