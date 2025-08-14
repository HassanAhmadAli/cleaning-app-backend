import mongoose from "mongoose";

import {
    ModelNames,
    PostCategoryEnum
} from "../utils/constants.js";

const PostMongooseSchema = new mongoose.Schema({
    author: {
        type: mongoose.Schema.Types.ObjectId,
        ref: ModelNames.Customer,
    },
    title: { type: String, required: true },
    body: { type: String, required: true },
    category: {
        type: String,
        required: true,
        enum: Object.values(PostCategoryEnum),
    },
    commentsList: {
        type: [{ type: mongoose.Schema.Types.ObjectId, ref: ModelNames.Comment }],
        default: [],
    },
    likedBy: {
        type: [{ type: mongoose.Schema.Types.ObjectId, ref: ModelNames.Customer }],
        default: [],
    },
    dislikedBy: {
        type: [{ type: mongoose.Schema.Types.ObjectId, ref: ModelNames.Customer }],
        default: [],
    },
} as const);

export type PostDoc = mongoose.InferSchemaType<typeof PostMongooseSchema>;
export const PostModel = mongoose.model<PostDoc>(
    ModelNames.Post,
    PostMongooseSchema
);
export * from "./post.zod.js";