import { type Response, type NextFunction } from "express";
import { type AuthRequest } from "@/middleware/auth.js";
import path from "path";
import { deleteFile } from "@spark/lib-shared"
import { env, AppError, ObjectIDSchema } from "@spark/lib-shared"
import { CompanyAdminModel} from "@spark/lib-admin"

export const DeletImage = async (req: AuthRequest, res: Response, next: NextFunction) => {
  const id = ObjectIDSchema.parse(req.id);
  const oldImage = await CompanyAdminModel.findById(id);
  if (!oldImage?.image) {
    return next(new AppError("image not found", 404));
  }
  const oldFilePath = path.join(env.SERVER_IMAGE_DIRECTORY, "/api/api-company-admin/public/uploads/" + oldImage?.image);
  deleteFile(oldFilePath)

  await CompanyAdminModel.findByIdAndUpdate(id, { image: null }, { new: true });
  res.status(200).json({
    state: "Success",
    message: "Deleted image successfully",
  });
}