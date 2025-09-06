import { type NextFunction, type Response } from "express";
import { type AuthRequest } from "@/middleware/auth.js";
import {  Order,ObjectIDSchema, OrderEmployeModel,orderEmployeeInputSchema,AppError,ServicesCompanyModel,EmployeeModel} from "@spark/lib-shared"
import { CompanyAdminModel} from "@spark/lib-admin"

const addSchema = orderEmployeeInputSchema.pick({
    employeeIds:true,
    order:true
})

export const addOrderEmployee = async (req: AuthRequest, res: Response,next:NextFunction) => {
  const id = ObjectIDSchema.parse(req.id);
  const data = addSchema.parse(req.body)
  const admin = await CompanyAdminModel.findById(id);
  const exist = await OrderEmployeModel.findOne({order:data.order})
  if(exist){
       return next(new AppError("You can not send request for order", 409));   
  }
  const orders = await Order.findById(data.order);  
  if(!orders){
      return next(new AppError("Order not found", 404));
  }
  const check = await ServicesCompanyModel.findById(orders.service)
  if(!check?.company.equals(admin?.companyId)){
       return next(new AppError("You can not use a order that is not in your company", 403)); 
  }
  if(orders.status !== "Active"){
          return next(new AppError("You can not add request to employee because the status order is not actvie", 403)); 
  }
  if(orders.numberOfWorkders !== data.employeeIds.length){
        return next(new AppError(`You must send a request to ${orders.numberOfWorkders} employees`, 400));
  }
    const employees = await EmployeeModel.find({_id:{ $in: data.employeeIds},statusWork:"Available",companyId:admin?.companyId}).select('_id')
    
  if(employees.length !== data.employeeIds.length){
        return next(new AppError("invalid input employee Ids", 400)); 
  }


 
 
  const orderDetials = new OrderEmployeModel({

        employeeIds:data.employeeIds.map(c=>({employe:c})),
        order:data.order
  })

  await orderDetials.save()

  res.status(201).json({
    state: "Success",
    message:"Employees have been added to make an order,please confirm the request (Active,Failed)",
    requestOrder:orderDetials

  });
}