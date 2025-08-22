import { type Response, type NextFunction } from "express";
import { type AuthRequest } from "@/middleware/auth.middleware.js";
import {
    SuperAdminModel,
    SuperAdminInputSchema,

} from "@/models/super-admin.js";
import { FileSchema } from "@/models/file-schema.js"
import { env, AppError } from "@spark/lib-shared"
import path from "path";
import deleteFile from "@/utils/deleteImage.js"

const updateProfiSchema = SuperAdminInputSchema.pick({
    name: true,
    email:true
}).partial();
export const updateProfile = async (req: AuthRequest, res: Response, next: NextFunction) => {
    const id = req.id;
    const data = updateProfiSchema.parse(req.body);
    if (req.file !== undefined) {
        FileSchema.parse(req.file);
        const oldImage = await SuperAdminModel.findById(id);
        if (oldImage?.image !== null) {
            const oldFilePath = path.join(env.SERVER_IMAGE_DIRECTORY, "/api/api-super-admin/public/uploads/" + oldImage?.image);
            deleteFile(oldFilePath)
        } else {
            return next(new AppError("you must upload image then update", 404));
        }
    }

    const edit = await SuperAdminModel.findByIdAndUpdate(id, { name: data?.name,email:data?.email, image: req.file?.filename }, { new: true }).select(['-password', '-verificationPin', '-passwordResetVerified']);
    res.status(200).json({
        state: "Success",
        message: "Updated Account successfully",
        data: edit

    });
}