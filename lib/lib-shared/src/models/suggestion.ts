import mongoose from "mongoose"
import { ModelNames } from "../utils/constants.js"

export const SuggestionMongooseSchema = new mongoose.Schema(
    {
        suggestId: {
            type: mongoose.SchemaTypes.ObjectId,
            ref: ModelNames.Company,
            required: true
        },
        title: {
            type: mongoose.SchemaTypes.String,
            required: true
        },
        description: {
            type: mongoose.SchemaTypes.String,
            required: true
        },
        status: {
            type: mongoose.SchemaTypes.String,
            enum: ["pending", "reviewed", "approved", "rejected"],
            default: "pending"
        }
    } as const,
    { timestamps: true } as const
)

export const SuggestionModel = mongoose.model(ModelNames.Suggestion, SuggestionMongooseSchema)
export * from "./suggestion.zod.js";