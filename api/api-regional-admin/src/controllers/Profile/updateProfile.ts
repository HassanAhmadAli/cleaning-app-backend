import { type NextFunction, type Response} from "express";
import { type AuthRequest } from "@/middleware/auth.middleware.js";
import {RegionalAdminModel,RegionalAdminInputSchema} from "@spark/lib-admin"
import { FileSchema } from "@/models/file-schema.js"
import { env } from "@spark/lib-shared"
import path from "path";
import deleteFile from "@/utils/deleteImage.js"
import _ from 'lodash';

//zod schema
const updateProfiSchema = RegionalAdminInputSchema.pick({
    name: true,
}).partial();

export const updateProfile = async (req: AuthRequest, res: Response,_next:NextFunction) => {
    const id = req.id;
    const data = updateProfiSchema.parse(req.body);
    if (req.file !== undefined) {
        FileSchema.parse(req.file);
        const oldImage = await RegionalAdminModel.findById(id);
        if (oldImage?.image){
            const oldFilePath = path.join(env.SERVER_IMAGE_DIRECTORY,"/api/api-regional-admin/public/uploads/" + oldImage?.image);
            deleteFile(oldFilePath)
        }
    }


    const edit = await RegionalAdminModel.findByIdAndUpdate(id, { name: data?.name, image: req.file?.filename }, { new: true }).select(['-password', '-verificationPin', '-passwordResetVerified','-Region']);
    res.status(200).json({
        state: "Success",
        message: "Updated Account successfully",
        data: edit

    });
}