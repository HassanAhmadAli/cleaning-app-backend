import { type Response, type NextFunction } from 'express';
import { type AuthRequest } from "@/middleware/auth.js";
// import { FileSchema } from "@SPA"
import path from "path";
import { env, FileSchema, ObjectIDSchema } from "@spark/lib-shared";
import { CompanyAdminModel,CompanyAdminInputSchema} from "@spark/lib-admin"
import { deleteFile } from "@spark/lib-shared";

//zod schema
const RequestBodyParser = CompanyAdminInputSchema.pick({
    name: true,
}).partial();

export const updateProfile = async (req: AuthRequest, res: Response, _next: NextFunction) => {
    const id = ObjectIDSchema.parse(req.id);
    const data = RequestBodyParser.parse(req.body);
    if (req.file != undefined) {
        FileSchema.parse(req.file);
        const oldImage = await CompanyAdminModel.findById(id);
        if (oldImage?.image) {
            const oldFilePath = path.join(env.SERVER_IMAGE_DIRECTORY, "/api/api-company-admin/public/uploads/" + oldImage?.image);
            deleteFile(oldFilePath)
        }
    }
    const edit = await CompanyAdminModel.findByIdAndUpdate(id, { name: data?.name, image: req.file?.filename }, { new: true }).select(['-password', '-verificationPin', '-passwordResetVerified']);
    res.status(200).json({
        state: "Success",
        message: "Updated Account successfully",
        data: edit
    });
}