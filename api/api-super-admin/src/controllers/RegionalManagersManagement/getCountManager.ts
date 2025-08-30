import { type Response } from "express";
import { type AuthRequest } from "@/middleware/auth.js";
import { RegionalAdminModel } from '@spark/lib-admin';

export const getCountManager = async (_req: AuthRequest, res: Response) => {
  const count = await RegionalAdminModel.countDocuments();
  res.status(200).json({
    state: "success",
    message: "A number of manager have been brought",
    numberRegionManager: count
  });
}