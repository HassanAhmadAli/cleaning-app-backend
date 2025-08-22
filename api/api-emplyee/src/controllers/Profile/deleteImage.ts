import { type Response, type NextFunction } from "express";
import { type AuthRequest } from "@/middleware/auth.middleware.js";
import path from "path";
import deleteFile from "@/utils/deleteImage.js"
import { env, AppError,EmployeeModel } from "@spark/lib-shared"

export const DeletImage = async (req: AuthRequest, res: Response, next: NextFunction) => {
  const id = req.id;
  const oldImage = await EmployeeModel.findById(id);
  if (!oldImage?.image) {
    return next(new AppError("image not found", 404));
  }
  const oldFilePath = path.join(env.SERVER_IMAGE_DIRECTORY, "/api/api-emplyee/public/uploads/" + oldImage?.image);
  deleteFile(oldFilePath)

  await EmployeeModel.findByIdAndUpdate(id, { image: null }, { new: true });
  res.status(200).json({
    state: "Success",
    message: "Deleted image successfully",


  });
}