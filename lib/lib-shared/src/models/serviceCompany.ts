import mongoose from "mongoose"
import { ModelNames,ServiceTypesArray } from "../utils/constants.js"

export const ServicesCompanyMongooseSchema = new mongoose.Schema(
    {
    company: {
            type: mongoose.SchemaTypes.ObjectId,
            ref: ModelNames.Company,
            required: true
        },
    category: {
        type: String,
        enum: ServiceTypesArray,
        required: true
    },
    pricePerHour: {
        type: Number,
        required: true
       },


    } as const,
    { timestamps: true } as const
)

export const ServicesCompanyModel = mongoose.model(ModelNames.servicesCompany, ServicesCompanyMongooseSchema)
export * from "./serviceCompany.zod.js";