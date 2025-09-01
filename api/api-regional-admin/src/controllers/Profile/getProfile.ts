import { type Response } from "express";
import { type AuthRequest } from "@/middleware/auth.js";
import {RegionalAdminModel} from "@spark/lib-admin"
import { ObjectIDSchema } from "@spark/lib-shared";

export const getMyProfile = async (req: AuthRequest, res: Response) => {
  const id = ObjectIDSchema.parse(req.id);
  const myprofile = await RegionalAdminModel.findById(id).select(['name', 'email', 'image', 'createdAt','status']).populate('Region');

  res.status(200).json({
    state: "Success",
    message: "Your account information has been successfully brought in",
    data: myprofile,
  });
}