import { type Response, type NextFunction } from 'express';
import { type AuthRequest } from "@/middleware/auth.js";
// import { FileSchema } from "@SPA"
import path from "path";
import { EmployeeModel, EmplyeeInputSchema, env, FileSchema, ObjectIDSchema } from "@spark/lib-shared";
import { deleteFile } from "@spark/lib-shared";

//zod schema
const RequestBodyParser = EmplyeeInputSchema.pick({
    name: true,
}).partial();

export const updateProfile = async (req: AuthRequest, res: Response, _next: NextFunction) => {
    const id = ObjectIDSchema.parse(req.id);
    const data = RequestBodyParser.parse(req.body);
    if (req.file != undefined) {
        FileSchema.parse(req.file);
        const oldImage = await EmployeeModel.findById(id);
        if (oldImage?.image) {
            const oldFilePath = path.join(env.SERVER_IMAGE_DIRECTORY, "/api/api-emplyee/public/uploads/" + oldImage?.image);
            deleteFile(oldFilePath)
        }
    }
    const edit = await EmployeeModel.findByIdAndUpdate(id, { name: data?.name, image: req.file?.filename }, { new: true }).select(['-password', '-verificationPin', '-passwordResetVerified']);
    res.status(200).json({
        state: "Success",
        message: "Updated Account successfully",
        data: edit
    });
}