import { type NextFunction, type Response } from "express";
import { type AuthRequest } from "@/middleware/auth.js";
import _ from "lodash";
import { CompanyModel, AppError, ObjectIDSchema } from "@spark/lib-shared"
import { CompanyAdminModel} from "@spark/lib-admin"
import { z } from "zod/v4"

//zod schema
const RequestBodyParser = z.object({
    openTime: z.string(),
    closedTime: z.string(),
})

export const addinfoCompany = async (req: AuthRequest, res: Response, next: NextFunction) => {
    const id = ObjectIDSchema.parse(req.id);
    const data = RequestBodyParser.parse(req.body);
    const admin = await CompanyAdminModel.findById(id);
    const check = await CompanyModel.findById(admin?.companyId);
    if (!check) {
        return next(new AppError("Company not found", 404));
    }

     await CompanyModel.findOneAndUpdate({ _id: admin?.companyId}, {
        openTime:data.openTime,
        closedTime:data.closedTime

    }, { new: true })


    res.status(200).json({
        state: "success",
        message: "Add info time company successfully",

    });
}