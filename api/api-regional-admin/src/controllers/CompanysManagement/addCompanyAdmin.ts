import { type NextFunction, type Response } from "express";
import { type AuthRequest } from "@/middleware/auth.js";
import { z } from "zod/v4";
import _ from "lodash";
import { FileSchema } from "@spark/lib-shared";
import { CompanyAdminModel, CompanyAdminInputSchema, RegionalAdminModel } from "@spark/lib-admin"
import { CompanyModel, companyInputSchema, AppError, hashPassword, ObjectIDSchema } from "@spark/lib-shared"

//zod schema
const addcompanyInputSchema = z.intersection(CompanyAdminInputSchema, companyInputSchema)

export const addCompanyAdmin = async (req: AuthRequest, res: Response, next: NextFunction) => {
    const id = ObjectIDSchema.parse(req.id);
    const data = addcompanyInputSchema.parse(req.body);
    const region = await RegionalAdminModel.findById(id);

    if (!req.file) {
        return next(new AppError("catchPhrase is required", 400))
    }
    FileSchema.parse(req.file);
    const check = await CompanyAdminModel.findOne({ email: data.email })
    if (check) {
        return next(new AppError("company Admin already exists", 409));
    }
    const exist_name = await CompanyModel.findOne({ name: data.companyName })
    if (exist_name) { return next(new AppError("company is exists", 409)); }

    const exist = await CompanyModel.findOne({ commercialRegister: data.commercialRegister })
    if (exist) { return next(new AppError("commercial Register is exists", 409)); }

    const test = await CompanyModel.findOne({ industrialRegister: data.industrialRegister })
    if (test) { return next(new AppError("industrial Register is exists", 409)); }

    const company = await CompanyModel.create({
        name: data.companyName,
        catchPhrase: req.file.filename,
        commercialRegister: data.commercialRegister,
        industrialRegister: data.industrialRegister,
        descripttion: data.descripttion,
        address: data?.address,
        Region: region?.Region
    })

    const companyAdmin = new CompanyAdminModel({
        ..._.omit(data, ["password"]),
        password: await hashPassword({ rawPassword: data.password }),
        companyId: company._id,
        isVerified: true
    });
    await companyAdmin.save();

    res.status(201).json({
        state: "success",
        message: "Added company Admin successfully",

    });
}