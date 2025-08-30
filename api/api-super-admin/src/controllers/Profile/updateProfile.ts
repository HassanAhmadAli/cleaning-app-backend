import { type NextFunction, type Response } from "express";
import { type AuthRequest } from "@/middleware/auth.js";
import {
    SuperAdminModel,
    SuperAdminInputSchema,

} from "@/models/super-admin.js";
import { deleteFile, env, FileSchema, ObjectIDSchema } from "@spark/lib-shared"
import path from "path";

//zod schema
const RequestBodyParser = SuperAdminInputSchema.pick({
    name: true,
}).partial();

export const updateProfile = async (req: AuthRequest, res: Response, _next: NextFunction) => {
    const id = ObjectIDSchema.parse(req.id);
    const data = RequestBodyParser.parse(req.body);
    if (req.file != undefined) {
        FileSchema.parse(req.file);
        const oldImage = await SuperAdminModel.findById(id);
        if (oldImage?.image) {
            const oldFilePath = path.join(env.SERVER_IMAGE_DIRECTORY, "/api/api-super-admin/public/uploads/" + oldImage?.image);
            deleteFile(oldFilePath)
        }
    }

    const edit = await SuperAdminModel.findByIdAndUpdate(id, { name: data?.name, image: req.file?.filename }, { new: true }).select(['-password', '-verificationPin', '-passwordResetVerified']);
    res.status(200).json({
        state: "Success",
        message: "Updated Account successfully",
        data: edit

    });
}