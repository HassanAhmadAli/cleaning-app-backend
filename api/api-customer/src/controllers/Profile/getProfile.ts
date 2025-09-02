import { type Response } from "express";
import { type AuthRequest } from "@/middleware/auth.js";
import { CustomerModel, ObjectIDSchema, } from "@spark/lib-shared"

export const getMyProfile = async (req: AuthRequest, res: Response) => {
  const id = ObjectIDSchema.parse(req.id);
  const myprofile = await CustomerModel.findById(id).select(['name', 'email', 'image', 'createdAt', 'status']);

  res.status(200).json({
    state: "Success",
    message: "Your account information has been successfully brought in",
    data: myprofile,
  });
}