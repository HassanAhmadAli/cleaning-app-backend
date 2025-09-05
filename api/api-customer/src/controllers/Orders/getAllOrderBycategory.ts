import { type NextFunction, type Response } from "express";
import mongoose from "mongoose";
import { type AuthRequest } from "@/middleware/auth.js";
import { AppError,ObjectIDSchema,Order,paginate,ServicesCompanyModel} from "@spark/lib-shared"




export const getAllOrderBycategory = async (req: AuthRequest, res: Response,next:NextFunction) => {
  const page = parseInt(req.query.page as string) || 1;
  const limit = parseInt(req.query.limit as string) || 10;
  const {status,category} = req.query; 
  const id = ObjectIDSchema.parse(req.id);
  if(!category){
        return next(new AppError("Invalid option: expected one of home_clean|car_clean|carpet_clean|building_clean|office_clean→ at category", 400));
  }
  const services = await ServicesCompanyModel.find({category:category}).select('_id').exec()
  const servicesId = services.map(c => new mongoose.Types.ObjectId(c._id));
  let query = {}

  status
  ? query = {customer:id,status:status,service : { $in: servicesId }} 
  : query = {customer:id,service : { $in: servicesId }}

  const order = await paginate({
      model: Order,
      filter:query,
      page,
      limit,
      populate:'service customer bunch',
      selPopulate:'name email title category '
    
    });


  res.status(200).json({
    state: "Success",
    message:"Fetch Orders successfully",
    orders:order
  });
}