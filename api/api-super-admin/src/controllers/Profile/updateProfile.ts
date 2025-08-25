import { type NextFunction, type Response } from "express";
import { type AuthRequest } from "@/middleware/auth.middleware.js";
import {
    SuperAdminModel,
    SuperAdminInputSchema,

} from "@/models/super-admin.js";
import { FileSchema } from "@/models/file-schema.js"
import { env } from "@spark/lib-shared"
import path from "path";
import deleteFile from "@/utils/deleteImage.js"

//zod schema
const updateProfiSchema = SuperAdminInputSchema.pick({
    name: true,

}).partial();

export const updateProfile = async (req: AuthRequest, res: Response,_next:NextFunction) => {
    const id = req.id;
    const data = updateProfiSchema.parse(req.body);
    if (req.file !== undefined) {
        FileSchema.parse(req.file);
        const oldImage = await SuperAdminModel.findById(id);
        if (oldImage?.image) {
            const oldFilePath = path.join(env.SERVER_IMAGE_DIRECTORY,"/api/api-super-admin/public/uploads/" + oldImage?.image);
            deleteFile(oldFilePath)
        }
    }
   

    const edit = await SuperAdminModel.findByIdAndUpdate(id, { name: data?.name,image: req.file?.filename }, { new: true }).select(['-password', '-verificationPin', '-passwordResetVerified']);
    res.status(200).json({
        state: "Success",
        message: "Updated Account successfully",
        data: edit

    });
}