import { type NextFunction, type Response} from "express";
import { type AuthRequest } from "@/middleware/auth.middleware.js";
import {RegionalAdminModel,RegionalAdminInputSchema} from "@spark/lib-admin"
import { FileSchema } from "@/models/file-schema.js"
import { env,AppError } from "@spark/lib-shared"
import path from "path";
import deleteFile from "@/utils/deleteImage.js"

//zod schema
const updateProfiSchema = RegionalAdminInputSchema.pick({
    name: true,
    email:true
}).partial();

export const updateProfile = async (req: AuthRequest, res: Response,next:NextFunction) => {
    const id = req.id;
    const data = updateProfiSchema.parse(req.body);
    if (req.file !== undefined) {
        FileSchema.parse(req.file);
        const oldImage = await RegionalAdminModel.findById(id);
        if (oldImage?.image){
            const oldFilePath = path.join(env.SERVER_IMAGE_DIRECTORY, "/api/api-regional-admin/public/uploads/" + oldImage?.image);
            deleteFile(oldFilePath)
        }
    }
        const check = await RegionalAdminModel.findOne({email:data.email});
        if(check){
          return next(new AppError("email is exists", 409));
        }

    const edit = await RegionalAdminModel.findByIdAndUpdate(id, { name: data?.name,email:data?.email, image: req.file?.filename }, { new: true }).select(['-password', '-verificationPin', '-passwordResetVerified']);
    res.status(200).json({
        state: "Success",
        message: "Updated Account successfully",
        data: edit

    });
}