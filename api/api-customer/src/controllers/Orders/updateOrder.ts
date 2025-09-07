import { type NextFunction, type Response } from "express";
import { type AuthRequest } from "@/middleware/auth.js";
import {  ObjectIDSchema,ServicesCompanyModel,Order,OrderSchema,AppError,BunchModel} from "@spark/lib-shared"


//zod schema
const updateOrderSchema = OrderSchema.pick({
      lat:true,
      lng:true,
      numberOfHours:true,
      numberOfWorkders:true,
      vehicleTypes: true,
      orderDate:true,
      bunch:true

}).partial()


export const updateOrder = async (req: AuthRequest, res: Response,next:NextFunction) => {
  const orderId = ObjectIDSchema.parse(req.params.id);
  const data = updateOrderSchema.parse(req.body)
  let price:Number = 0
 
  const check = await Order.findById(orderId)
  if(!check){
      return next(new AppError("Order not found", 404));
  }
  if(check.status !== "Pending"){
        return next(new AppError("You can not update order ", 403));
  }
  if(data.bunch){
    const bunch  = await  BunchModel.findById(data.bunch)
    if(!bunch){
        return next(new AppError("Bunch not found", 404));
    }
  }

  const infoOrder = await Order.findByIdAndUpdate(orderId,{
    numberOfHours:data.numberOfHours,
    numberOfWorkders:data.numberOfWorkders,
    bunch:data.bunch,
    'customerAddress.lat':data.lat,
    'customerAddress.lng':data.lng,
    orderDate:data.orderDate
  },{new:true})
  const addprice = await BunchModel.findById(infoOrder?.bunch)
  const service = await ServicesCompanyModel.findById(infoOrder?.service)
  price = (infoOrder?.numberOfHours! * service?.pricePerHour! ) + addprice?.price!

const detalis =  await Order.findByIdAndUpdate(orderId,{totalPrice:price},{new:true})

  res.status(200).json({
    state: "Success",
    message:"Updated order successfully",
    order:detalis

  });
}