import mongoose from "mongoose";
import { ModelNames } from "../utils/constants.js";
import { geoMongooseSchema } from "./geo.js";
export const ServiceMongooseSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    category: {
        type: String,
        enum: ["type1", "type2", "type3", "type4"],
        required: true
    },
    pricePerManHour: {
        type: Number,
        required: true
    },
    location: {
        type: geoMongooseSchema,
        required: true
    },
    company: {
        type: mongoose.Types.ObjectId,
        ref: ModelNames.Company,
        required: true
    }
})

export const ServiceModel = mongoose.model(ModelNames.Service, ServiceMongooseSchema);
