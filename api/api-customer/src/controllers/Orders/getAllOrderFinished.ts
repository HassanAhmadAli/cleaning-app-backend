import { type NextFunction, type Response } from "express";

import { type AuthRequest } from "@/middleware/auth.js";
import { ObjectIDSchema,Order,paginate,} from "@spark/lib-shared"




export const getAllOrderFinished = async (req: AuthRequest, res: Response,_next:NextFunction) => {
  const page = parseInt(req.query.page as string) || 1;
  const limit = parseInt(req.query.limit as string) || 10;
 
  const id = ObjectIDSchema.parse(req.id);
 
 
  

  const order = await paginate({
      model: Order,
      filter:{customer:id,status:"Finished"},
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