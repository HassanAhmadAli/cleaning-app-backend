import mongoose from "mongoose";
import { ModelNames } from "../utils/constants.js";

const orderUnitSchema = new mongoose.Schema({
    typeOfPiece: { type: String, required: true },
    typeOfService: { type: String, required: true },
    number: { type: Number, required: true },
});

const orderSchema = new mongoose.Schema({
    customerName: { type: String, required: true },
    orderUnits: [orderUnitSchema],
    customerAddress: { type: String, required: true },
    totalPrice: { type: Number, required: true },
}, { timestamps: true });

export const Order = mongoose.model(ModelNames.Order, orderSchema);
export * from "./order.zod.js";