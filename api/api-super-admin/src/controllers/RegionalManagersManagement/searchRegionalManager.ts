import { type Response, type NextFunction } from "express";
import { type AuthRequest } from "@/middleware/auth.js";
import { AppError } from "@spark/lib-shared"
import { RegionalAdminModel } from '@spark/lib-admin';


export const searchRegionalManger = async (req: AuthRequest, res: Response, next: NextFunction) => {
  const { name, Region } = req.query;
  let query = {}
  if (!name) {
    Region
      ? query = {
        Region: Region
      }
      : query = {}
  } else {
    Region
      ? query = {
        name: { $regex: name, $options: 'i' },
        Region: Region
      }
      : query = {
        name: { $regex: name, $options: 'i' }
      }
  }

  const data = await RegionalAdminModel.find(query).populate('Region').select(['name', 'email', 'image', 'status']);
  if (data.length == 0) {
    return next(new AppError("regionalManagers not found ", 404));
  }
  res.status(200).json({
    state: "success",
    message: "fetch regionalMangers successfully",
    data: data,

  });
}