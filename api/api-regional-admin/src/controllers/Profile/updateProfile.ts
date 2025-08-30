import { type NextFunction, type Response } from "express";
import { type AuthRequest } from "@/middleware/auth.js";
import { RegionalAdminModel, RegionalAdminInputSchema } from "@spark/lib-admin"
import { deleteFile, FileSchema } from "@spark/lib-shared"
import { env, ObjectIDSchema } from "@spark/lib-shared"
import path from "path";

import _ from 'lodash';

//zod schema
const RequestBodyParser = RegionalAdminInputSchema.pick({
    name: true,
}).partial();

export const updateProfile = async (req: AuthRequest, res: Response, _next: NextFunction) => {
    const id = ObjectIDSchema.parse(req.id);
    const data = RequestBodyParser.parse(req.body);
    if (req.file != undefined) {
        FileSchema.parse(req.file);
        const oldImage = await RegionalAdminModel.findById(id);
        if (oldImage?.image) {
            const oldFilePath = path.join(env.SERVER_IMAGE_DIRECTORY, "/api/api-regional-admin/public/uploads/" + oldImage?.image);
            deleteFile(oldFilePath)
        }
    }

    const edit = await RegionalAdminModel.findByIdAndUpdate(id, { name: data?.name, image: req.file?.filename }, { new: true }).select(['-password', '-verificationPin', '-passwordResetVerified', '-Region']);
    res.status(200).json({
        state: "Success",
        message: "Updated Account successfully",
        data: edit

    });
}