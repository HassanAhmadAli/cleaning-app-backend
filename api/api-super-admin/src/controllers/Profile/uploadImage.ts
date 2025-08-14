import { type Response, type NextFunction } from "express";
import { type AuthRequest } from "@/middleware/auth.middleware.js";
import {
  SuperAdminModel,

} from "@/models/super-admin.js";
import { AppError } from "@spark/lib-shared"
import { FileSchema } from "@/models/file-schema.js";

export const uploadImage = async (req: AuthRequest, res: Response, next: NextFunction) => {

  if (!req.file) {
    return next(new AppError("image is required", 400));
  }
  FileSchema.parse(req.file);
  const image = await SuperAdminModel.findByIdAndUpdate(req.id, { image: req.file.filename }, { new: true });
  res.status(200).json({
    state: "Success",
    message: "upload image successfully",
    image: image?.image

  });
}