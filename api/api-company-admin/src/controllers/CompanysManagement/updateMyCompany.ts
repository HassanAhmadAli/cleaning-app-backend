import { type NextFunction, type Response } from "express";
import { type AuthRequest } from "@/middleware/auth.js";
import _ from "lodash";

import { CompanyModel, companyInputSchema, AppError, ObjectIDSchema } from "@spark/lib-shared"
import { CompanyAdminModel} from "@spark/lib-admin"


//zod schema
const RequestBodyParser = companyInputSchema.pick({
        companyName:true,
        commercialRegister:true,
        industrialRegister: true,
        descripttion:true,
        address: true,
        openTime:true,
        closedTime:true
}).partial();

export const updateMyCompany = async (req: AuthRequest, res: Response, next: NextFunction) => {
    const id = ObjectIDSchema.parse(req.id);
    const data = RequestBodyParser.parse(req.body);
    const admin = await CompanyAdminModel.findById(id);
    const check = await CompanyModel.findById(admin?.companyId);
    if (!check) {
        return next(new AppError("Company not found", 404));
    }


    const exist_name = await CompanyModel.findOne({ name: data.companyName })
    if (exist_name) { return next(new AppError("company-name is exists", 409)); }

    const exist = await CompanyModel.findOne({ commercialRegister: data.commercialRegister })
    if (exist) { return next(new AppError("commercial Register is exists", 409)); }

    const test = await CompanyModel.findOne({ industrialRegister: data.industrialRegister })
    if (test) { return next(new AppError("industrial Register is exists", 409)); }

    const edit = await CompanyModel.findOneAndUpdate({ _id: admin?.companyId}, {
        name: data.companyName,
        commercialRegister: data.commercialRegister,
        industrialRegister: data.industrialRegister,
        address: data.address,
        descripttion: data.descripttion,
        openTime:data.openTime,
        closedTime:data.closedTime

    }, { new: true })


    res.status(200).json({
        state: "success",
        message: "updated company successfully",
        company: edit

    });
}