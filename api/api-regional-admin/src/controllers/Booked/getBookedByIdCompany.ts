import { type NextFunction, type Response } from "express";
import { type AuthRequest } from "@/middleware/auth.js";
import mongoose from "mongoose";
import {  Order,ObjectIDSchema,ServicesCompanyModel,paginate, CompanyModel,AppError} from "@spark/lib-shared"
import { RegionalAdminModel} from "@spark/lib-admin"



export const getBookedByIdCompany = async (req: AuthRequest, res: Response,next:NextFunction) => {
  const companyId = ObjectIDSchema.parse(req.params.id);
  const page = parseInt(req.query.page as string) || 1;
  const limit = parseInt(req.query.limit as string) || 10;
  const admin = await RegionalAdminModel.findById(req.id);
  const company = await CompanyModel.findById(companyId)

  if(!company){
       return next(new AppError("Company not found", 404));
  }
  if(!company.Region.equals(admin?.Region)){
          return next(new AppError("You can not fetch a order that is not in your Region", 403)); 
  }

  const services = await ServicesCompanyModel.find({company:companyId}).select('_id').exec()
  const servicesId = services.map(c => new mongoose.Types.ObjectId(c._id));


  
  
  
    const myOrder = await paginate({
      model: Order,
      filter: {service: { $in: servicesId },status:"Failed"},
      page,
      limit,
      populate:'customer service bunch',
      selPopulate:'name email title price pricePerHour category '
     
    });

  res.status(200).json({
    state: "Success",
    message:"Fetched Orders successfully",
    OrderDetails:myOrder

  });
}