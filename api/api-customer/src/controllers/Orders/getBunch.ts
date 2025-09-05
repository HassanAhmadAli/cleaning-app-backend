import { type NextFunction, type Response } from "express";
import { type AuthRequest } from "@/middleware/auth.js";
import { BunchModel} from "@spark/lib-shared"




export const getBunch = async (req: AuthRequest, res: Response,_next:NextFunction) => {

  const company = req.params.id; 
 
  const infoBunch = await BunchModel.find({companyId:company})


  res.status(200).json({
    state: "Success",
    message:"Fetch Bunches successfully",
    Bunches:infoBunch
  });
}