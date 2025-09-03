import mongoose from "mongoose";
import { ModelNames } from "../utils/constants.js";


const orderUnitSchema = new mongoose.Schema({
    service: {
        type: mongoose.Types.ObjectId,
        required: true,
        ref: ModelNames.Service
    },
    numberOfHours: { type: Number, required: true },
    numberOfWorkders: { type: Number, required: true },
});

const orderSchema = new mongoose.Schema({
    customer: {
        type: mongoose.Types.ObjectId,
        ref: ModelNames.Customer,
        required: true
    },
    status: {
        type: mongoose.SchemaTypes.String,
        enum: ["Active", "Pending", "Failed"],
        required: true,
    },
    orderUnits: [orderUnitSchema],
    customerAddress: { type: String, required: true },
    totalPrice: { type: Number, required: true },
}, { timestamps: true });

export const Order = mongoose.model(ModelNames.Order, orderSchema);
export * from "./order.zod.js";