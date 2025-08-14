import { type Response } from "express";
import { type AuthRequest } from "@/middleware/auth.middleware.js";
import {
    SuperAdminModel,
} from "@/models/super-admin.js";

 
 
 export const getMyProfile = async (req: AuthRequest, res: Response) => {
    const id = req.id;
    const myprofile = await SuperAdminModel.findById(id).select(['name','email','image','createdAt','updatedAt']);

    res.status(200).json({
      state: "Success",
      message: "Your account information has been successfully brought in",
      data: myprofile,
    });
  }