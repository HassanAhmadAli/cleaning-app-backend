import { type NextFunction, type Response } from "express";
import { type AuthRequest } from "@/middleware/auth.js";
import {  Order,ObjectIDSchema, OrderEmployeModel,orderEmployeeInputSchema,AppError,ServicesCompanyModel,EmployeeModel} from "@spark/lib-shared"
import { CompanyAdminModel} from "@spark/lib-admin"
import admin from "@/config/firebase.js";

const addSchema = orderEmployeeInputSchema.pick({
    employeeIds:true,
    order:true
})

export const addOrderEmployee = async (req: AuthRequest, res: Response,next:NextFunction) => {
  try{
  const id = ObjectIDSchema.parse(req.id);
  const data = addSchema.parse(req.body)
  const admins = await CompanyAdminModel.findById(id);
  const exist = await OrderEmployeModel.findOne({order:data.order})
  if(exist){
       return next(new AppError("You can not send request for order", 409));   
  }
  const orders = await Order.findById(data.order);  
  if(!orders){
      return next(new AppError("Order not found", 404));
  }
  const check = await ServicesCompanyModel.findById(orders.service)
  if(!check?.company.equals(admins?.companyId)){
       return next(new AppError("You can not use a order that is not in your company", 403)); 
  }
  if(orders.status !== "Active"){
          return next(new AppError("You can not add request to employee because the status order is not actvie", 403)); 
  }
  if(orders.numberOfWorkders !== data.employeeIds.length){
        return next(new AppError(`You must send a request to ${orders.numberOfWorkders} employees`, 400));
  }
    const employees = await EmployeeModel.find({_id:{ $in: data.employeeIds},statusWork:"Available",companyId:admins?.companyId}).select('_id')
    
  if(employees.length !== data.employeeIds.length){
        return next(new AppError("invalid input employee Ids", 400)); 
  }


 
 
  const orderDetials = new OrderEmployeModel({

        employeeIds:data.employeeIds.map(c=>({employe:c})),
        order:data.order
  })

  await orderDetials.save()
  const empltoken = await EmployeeModel.find({_id:{$in:data.employeeIds}})
  const messages = empltoken.filter(e=>e.TokenFer).map(e=>({
    token:e.TokenFer,
    notification:{
      title:"New Request",
      body:"You have been assigned a Order,Please follow him"
    },
    data:{
      orderRequest:orderDetials._id.toString(),
      employeeId:e._id.toString()
    }
  }))
  
  if(messages.length > 0){
    const response = await Promise.all(messages.map(msg=>admin.messaging().send(msg)));
    console.log("Sending notification",response.length);
    
  }
  res.status(201).json({
    state: "Success",
    message:"Employees have been added to make an order,please confirm the request (Active,Failed)",
    requestOrder:orderDetials

  });
}catch(error:any){
  res.status(500).json({status:"faild",error:error.message})
}
}