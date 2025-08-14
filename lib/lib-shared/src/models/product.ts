import mongoose from "mongoose";

import { ProductCategoryEnum, ModelNames } from "../utils/constants.js";

const productMongooseSchema = new mongoose.Schema(
    {
        title: { type: String, required: true },
        price: { type: Number, required: true },
        description: { type: String, required: true },
        category: {
            type: String,
            required: true,
            enum: Object.values(ProductCategoryEnum),
        },
        image: { type: String, required: true },
        rating: {
            rate: { type: Number, required: true },
            count: { type: Number, required: true },
        },
    } as const,
    {
        timestamps: true,
    } as const
);

export const ProductModel = mongoose.model(
    ModelNames.Product,
    productMongooseSchema
);
export * from "./product.zod.js";