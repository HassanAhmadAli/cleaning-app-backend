import { type Response, type NextFunction } from "express";
import { type AuthRequest } from "@/middleware/auth.middleware.js";
import {RegionalAdminModel} from "@spark/lib-admin"
import path from "path";

import deleteFile from "@/utils/deleteImage.js"
import { env, AppError } from "@spark/lib-shared"

export const DeletImage = async (req: AuthRequest, res: Response, next: NextFunction) => {
  const id = req.id;
  const oldImage = await RegionalAdminModel.findById(id);
  if (!oldImage?.image) {
    return next(new AppError("image not found", 404));
  }
  const oldFilePath = path.join(env.SERVER_IMAGE_DIRECTORY, "/api/api-regional-admin/public/uploads/" + oldImage?.image);
  deleteFile(oldFilePath)

  await RegionalAdminModel.findByIdAndUpdate(id, { image: null }, { new: true });
  res.status(200).json({
    state: "Success",
    message: "Deleted image successfully",


  });
}