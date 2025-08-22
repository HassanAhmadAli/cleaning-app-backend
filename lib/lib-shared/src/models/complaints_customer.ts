import mongoose from "mongoose"
import { ModelNames } from "../utils/constants.js"

export const ComplaintsCustomerMongooseSchema = new mongoose.Schema(
    {
        company:{
            type:mongoose.SchemaTypes.ObjectId,
            ref:ModelNames.Company,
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

export const complaintsCustomerModel = mongoose.model(ModelNames.complaintsCustomer, ComplaintsCustomerMongooseSchema)
export * from "./complaints_customer.zod.js";