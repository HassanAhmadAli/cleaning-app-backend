import { type NextFunction, type Response } from "express";
import { type AuthRequest } from "@/middleware/auth.js";
import {AppError ,ServicesCompanyModel,paginate} from "@spark/lib-shared"



export const getAllService = async (req: AuthRequest, res: Response,next:NextFunction) => {
  const page = parseInt(req.query.page as string) || 1;
  const limit = parseInt(req.query.limit as string) || 10;
   const {category} = req.query;
    if(!category){
        return next(new AppError("Invalid option: expected one of home_clean|car_clean|carpet_clean|building_clean|office_clean→ at category", 400));
    }

  const service = await paginate({
      model: ServicesCompanyModel,
      filter: {category:category},
      page,
      limit,
      populate:'company',
      selPopulate:'name catchPhrase openTime closedTime '
    
    });


  res.status(200).json({
    state: "Success",
    message:"Fetch Services successfully",
    service:service
  });
}