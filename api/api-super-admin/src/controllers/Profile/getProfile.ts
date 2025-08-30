import { type Response } from "express";
import { type AuthRequest } from "@/middleware/auth.js";
import {
  SuperAdminModel,
} from "@/models/super-admin.js";
import { ObjectIDSchema } from "@spark/lib-shared";

export const getMyProfile = async (req: AuthRequest, res: Response) => {
  const id = ObjectIDSchema.parse(req.id);
  const myprofile = await SuperAdminModel.findById(id).select(['name', 'email', 'image', 'createdAt', 'updatedAt']);

  res.status(200).json({
    state: "Success",
    message: "Your account information has been successfully brought in",
    data: myprofile,
  });
}