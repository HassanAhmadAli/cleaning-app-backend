import mongoose from "mongoose"
import { ModelNames } from "../utils/constants.js"

export const ComplaintsCompanyMongooseSchema = new mongoose.Schema(
    {
        companyAdminId:{
            type:mongoose.SchemaTypes.ObjectId,
            ref:ModelNames.CompanyAdmin,
            required:true
        },
        title:{
            type:mongoose.SchemaTypes.String,
            required:true
        },
        description:{
            type:mongoose.SchemaTypes.String,
            required:true
        },
        image:{
            type:mongoose.SchemaTypes.String,
            required:false
        },
        customerId:{
            type:mongoose.SchemaTypes.ObjectId,
            ref:ModelNames.Customer,
            required:true
        },


    } as const,
    {
        timestamps: true
    } as const
)

export const complaintsCompanyModel = mongoose.model(ModelNames.complaintsCompany, ComplaintsCompanyMongooseSchema)
export * from "./complaints_company.zod.js";