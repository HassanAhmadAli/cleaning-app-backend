import mongoose from "mongoose";
import { ModelNames } from "../utils/constants.js";


// const orderUnitSchema = new mongoose.Schema({
//     service: {
//         type: mongoose.Types.ObjectId,
//         required: true,
//         ref: ModelNames.servicesCompany
//     },
//     numberOfHours: { type: Number, required: true },
//     numberOfWorkders: { type: Number, required: true },
//     vehicleTypes: {
//             type: String,
//             enum: ['sedan', 'suv', 'truck', 'van', 'motorcycle'],
//             required: false
//         },
// });

const orderSchema = new mongoose.Schema({
    customer: {
        type: mongoose.Types.ObjectId,
        ref: ModelNames.Customer,
        required: true
    },
    bunch: {
        type: mongoose.Types.ObjectId,
        ref: ModelNames.Bunch,
        required: true
    },
    status: {
        type: mongoose.SchemaTypes.String,
        enum: ["Active", "Pending", "Failed","Finished"],
        default:"Pending"
    },
    service: {
        type: mongoose.Types.ObjectId,
        required: true,
        ref: ModelNames.servicesCompany
    },
    numberOfHours: { type: Number, required: true },
    numberOfWorkders: { type: Number, required: true },
    vehicleTypes: {
            type: String,
            enum: ['sedan', 'suv', 'truck', 'van', 'motorcycle'],
            required: false
        },
    customerAddress: {   
    lat: { type: String, required: true },
    lng: { type: String, required: true }, 
},
    totalPrice: { type: Number, required: true },
    orderDate: { type:String , required: true },
}, { timestamps: true });

export const Order = mongoose.model(ModelNames.Order, orderSchema);
export * from "./order.zod.js";