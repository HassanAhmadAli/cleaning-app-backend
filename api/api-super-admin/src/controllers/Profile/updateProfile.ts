import { type Response, type NextFunction } from "express";
import { type AuthRequest } from "@/middleware/auth.middleware.js";
import {
    SuperAdminModel,
    SuperAdminInputSchema,
    FileSchema
} from "@/models/super-admin.js";
import { comparePasswordWithHash,AppError,path } from "@spark/lib-shared"


const updateProfiSchema = SuperAdminInputSchema.pick({
    name: true,
    email: true,
})
export const updateProfile = async (req: AuthRequest, res: Response, next: NextFunction) => {
    const id = req.id;
    const data = updateProfiSchema.parse(req.body);
    if (req.file !== undefined) {
        FileSchema.parse(req.file);
        const oldImage = await SuperAdminModel.findById(id);
        const oldFilePath = path.join(__dirname, '../public/admins/uploads/' + oldImage?.image);
        
    }
    const edit = await SuperAdminModel.findByIdAndUpdate(id, { data}, { new: true });
    res.status(200).json({
        state: "Success",
        message: "Updated Account successfully",
        data:edit

    });
}