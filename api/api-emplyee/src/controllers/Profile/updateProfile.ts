import { type Response, type NextFunction } from 'express';
import { type AuthRequest } from "@/middleware/auth.middleware.js";
import { FileSchema } from "@/models/file-schema.js"
import path from "path";
import {
   EmployeeModel,
   EmplyeeInputSchema,
   AppError,
   env,
   } from "@spark/lib-shared"
import deleteFile from "@/utils/deleteImage.js"


//zod schema
const updateProfiSchema = EmplyeeInputSchema.pick({
    name: true,
    email:true
}).partial();

export const updateProfile = async (req: AuthRequest, res: Response,next: NextFunction) => {
    const id = req.id;
    const data = updateProfiSchema.parse(req.body);
    if (req.file !== undefined) {
        FileSchema.parse(req.file);
        const oldImage = await EmployeeModel.findById(id);
        if (oldImage?.image){
            const oldFilePath = path.join(env.SERVER_IMAGE_DIRECTORY, "/api/api-emplyee/public/uploads/" + oldImage?.image);
            deleteFile(oldFilePath)
        }
    }
 
    const check = await EmployeeModel.findOne({email:data.email});
    if(check){
      return next(new AppError("email is exists", 409));
    }

    const edit = await EmployeeModel.findByIdAndUpdate(id, { name: data?.name,email:data?.email, image: req.file?.filename }, { new: true }).select(['-password', '-verificationPin', '-passwordResetVerified']);
    res.status(200).json({
        state: "Success",
        message: "Updated Account successfully",
        data: edit

    });
}