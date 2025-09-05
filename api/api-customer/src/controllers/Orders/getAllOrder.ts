import { type NextFunction, type Response } from "express";
import { type AuthRequest } from "@/middleware/auth.js";
import { Order,paginate,ObjectIDSchema} from "@spark/lib-shared"




export const getAllOrder = async (req: AuthRequest, res: Response,_next:NextFunction) => {
  const page = parseInt(req.query.page as string) || 1;
  const limit = parseInt(req.query.limit as string) || 10;
  const id = ObjectIDSchema.parse(req.id);
  const {status} = req.query; 
  let query = {}

  status
  ? query = {customer:id,status:status} 
  : query = {customer:id}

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