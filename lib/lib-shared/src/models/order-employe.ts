import mongoose from "mongoose"

import { ModelNames } from "../utils/constants.js";

const employeeAssignmentSchema = new mongoose.Schema({

    employe:{
            type: mongoose.SchemaTypes.ObjectId,
            ref: ModelNames.Emplyee,
            required: true
        },
    status:{
            type:mongoose.SchemaTypes.String,
            enum: ["assigned","in_progress","completed"],
            default:"assigned"
               }
})
export const orderEmployeMongooseSchema = new mongoose.Schema(
    {
        employeeIds: [employeeAssignmentSchema],
        order: {
            type: mongoose.SchemaTypes.ObjectId,
            ref: ModelNames.Order,
            required: true
        },
    status: {
        type: mongoose.SchemaTypes.String,
        enum: ["Active", "Pending", "Failed"],
        default:"Pending"
    },

    } as const,
    {
        timestamps: true
    } as const
);


export const OrderEmployeModel = mongoose.model(ModelNames.orderEmploy, orderEmployeMongooseSchema);
export * from "./order-employe.zod.js";
