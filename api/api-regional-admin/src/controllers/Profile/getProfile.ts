import { type Response } from "express";
import { type AuthRequest } from "@/middleware/auth.middleware.js";
import {RegionalAdminModel} from "@spark/lib-admin"

export const getMyProfile = async (req: AuthRequest, res: Response) => {
  const id = req.id;
  const myprofile = await RegionalAdminModel.findById(id).select(['name', 'email', 'image', 'createdAt','status']).populate('Region');

  res.status(200).json({
    state: "Success",
    message: "Your account information has been successfully brought in",
    data: myprofile,
  });
}