import mongoose from "mongoose"

import { ModelNames } from "../utils/constants.js";

export const BunchMongooseSchema = new mongoose.Schema(
    {
        companyId: {
            type: mongoose.SchemaTypes.ObjectId,
            ref: ModelNames.Company,
            required: true
        },
        title:{
            type:mongoose.SchemaTypes.String,
            required:true
        },
        description:{
            type:[mongoose.SchemaTypes.String],
            required:true
        },
        price:{
            type:mongoose.SchemaTypes.Number,
            required:true
        }
    } as const,
    {
        timestamps: true
    } as const
);


export const BunchModel = mongoose.model(ModelNames.Bunch, BunchMongooseSchema);
export * from "./bunch.zod.js";
