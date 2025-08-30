import { type Response, type NextFunction } from "express";
import { type AuthRequest } from "@/middleware/auth.js";
import { RegionalAdminModel } from "@spark/lib-admin"
import path from "path";
import { env, AppError, ObjectIDSchema, deleteFile } from "@spark/lib-shared"

const basePath = path.join(env.SERVER_IMAGE_DIRECTORY, "/api/api-regional-admin/public/uploads/");
export const DeletImage = async (req: AuthRequest, res: Response, next: NextFunction) => {
  const id = ObjectIDSchema.parse(req.id);
  const oldImage = await RegionalAdminModel.findById(id);
  if (oldImage == undefined || !oldImage?.image) {
    return next(new AppError("image not found", 404));
  }
  const oldFilePath = path.join(basePath + oldImage.image);
  deleteFile(oldFilePath)

  await RegionalAdminModel.findByIdAndUpdate(id, { image: null }, { new: true });
  res.status(200).json({
    state: "Success",
    message: "Deleted image successfully",
  });
}