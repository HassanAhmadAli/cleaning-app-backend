import { type NextFunction, type Response } from "express";
import { type AuthRequest } from "@/middleware/auth.js";
import mongoose from "mongoose";
import {  Order,ObjectIDSchema,ServicesCompanyModel,paginate} from "@spark/lib-shared"
import { CompanyAdminModel} from "@spark/lib-admin"



export const getMyOrders = async (req: AuthRequest, res: Response,_next:NextFunction) => {
  const id = ObjectIDSchema.parse(req.id);
  const page = parseInt(req.query.page as string) || 1;
  const limit = parseInt(req.query.limit as string) || 10;
  const status = req.query.status
  const admin = await CompanyAdminModel.findById(id);
  let  query = {}
  const services = await ServicesCompanyModel.find({company:admin?.companyId}).select('_id').exec()
  const servicesId = services.map(c => new mongoose.Types.ObjectId(c._id));

  status
  ? query = {service: { $in: servicesId },status:status}
  : query = {service: { $in: servicesId }}
  
    const myOrder = await paginate({
      model: Order,
      filter: query,
      page,
      limit,
      populate:'customer service bunch',
      selPopulate:'name email title price pricePerHour '
     
    });

  res.status(200).json({
    state: "Success",
    message:"Fetched Order successfully",
    OrderDetails:myOrder

  });
}