import { type NextFunction, type Response } from "express";
import { type AuthRequest } from "@/middleware/auth.js";
import {  ServicesCompanyModel,Order,OrderSchema,AppError,BunchModel} from "@spark/lib-shared"


//zod schema
const addOrderSchema = OrderSchema.pick({
      lat:true,
      lng:true,
      numberOfHours:true,
      numberOfWorkders:true,
      vehicleTypes: true,
      bunch:true,
      orderDate:true,
      service:true

})


export const addOrder = async (req: AuthRequest, res: Response,next:NextFunction) => {
  const data = addOrderSchema.parse(req.body)
  let price:Number = 0
  const isExist = await ServicesCompanyModel.findById(data.service);
  if(!isExist){
      return next(new AppError("Service not found", 404));
  }
  const check = await Order.findOne({service:data.service,customer:req.id});
  if(check){
      return next(new AppError("Order already exists", 409));
  }
  const bunch  = await  BunchModel.findById(data.bunch)
  if(!bunch){
      return next(new AppError("Bunch not found", 404));
  }
  if(!bunch.companyId.equals(isExist.company)){
      return next(new AppError("invalid id Bunch", 403));
      }
 price = (isExist.pricePerHour * data.numberOfHours) + bunch.price

  const infoOrder = new Order({
   service:data.service,
   customer:req.id,
   numberOfHours:data.numberOfHours,
   bunch:data.bunch,
   numberOfWorkders:data.numberOfWorkders,
   customerAddress:{
    lat:data.lat,
    lng:data.lng
   },
   vehicleTypes:data?.vehicleTypes,
   orderDate:data.orderDate,
   totalPrice:price
  })

  await infoOrder.save()

  res.status(201).json({
    state: "Success",
    message:"Added order successfully",
    statusOrder:infoOrder.status,
    totalPrice: infoOrder.totalPrice

  });
}