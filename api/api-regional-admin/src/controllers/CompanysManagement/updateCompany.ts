import { type NextFunction, type Response } from "express";
import { type AuthRequest } from "@/middleware/auth.js";
import _ from "lodash";
import { FileSchema } from "@spark/lib-shared";
import { RegionalAdminModel } from "@spark/lib-admin"
import { CompanyModel, companyInputSchema, AppError, ObjectIDSchema, env } from "@spark/lib-shared"
import path from "path";
import { deleteFile } from "@spark/lib-shared"

//zod schema
const RequestBodyParser = companyInputSchema.partial();

export const updateCompany = async (req: AuthRequest, res: Response, next: NextFunction) => {
    const id = ObjectIDSchema.parse(req.id);
    const CompanyId = ObjectIDSchema.parse(req.params.id);
    const data = RequestBodyParser.parse(req.body);

    const region = await RegionalAdminModel.findById(id);
    const check = await CompanyModel.findById(CompanyId);
    if (!check) {
        return next(new AppError("Company not found", 404));
    }

    if (req.file) {
        FileSchema.parse(req.file);
        const oldImage = await CompanyModel.findById(CompanyId);
        if (oldImage?.catchPhrase) {
            const oldFilePath = path.join(env.SERVER_IMAGE_DIRECTORY, "/api/api-regional-admin/public/uploads/" + oldImage?.catchPhrase);
            deleteFile(oldFilePath)
        }
    }


    const exist_name = await CompanyModel.findOne({ name: data.companyName })
    if (exist_name) { return next(new AppError("company is exists", 409)); }

    const exist = await CompanyModel.findOne({ commercialRegister: data.commercialRegister })
    if (exist) { return next(new AppError("commercial Register is exists", 409)); }

    const test = await CompanyModel.findOne({ industrialRegister: data.industrialRegister })
    if (test) { return next(new AppError("industrial Register is exists", 409)); }

    const edit = await CompanyModel.findOneAndUpdate({ _id: CompanyId, Region: region?.Region }, {
        name: data.companyName,
        catchPhrase: req.file?.filename,
        commercialRegister: data.commercialRegister,
        industrialRegister: data.industrialRegister,
        address: data.address,
        descripttion: data.descripttion

    }, { new: true })
    if (!edit) {
        return next(new AppError("You can not modify a company that is not in your Region", 403));
    }

    res.status(200).json({
        state: "success",
        message: "updated company successfully",
        company: edit

    });
}