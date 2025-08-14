import mongoose, {
    type InferSchemaType,
    type HydratedDocument,
} from "mongoose";
import { ModelNames } from "../utils/constants.js";
import { z } from "zod/v4";
import { ObjectIDSchema } from "../utils/zod.js";

export const postsListMongooseSchema = new mongoose.Schema({
    posts: {
        type: [{ type: mongoose.Types.ObjectId, ref: ModelNames.Post }],
        required: true,
    },
});

export type PostsListDoc = HydratedDocument<
    InferSchemaType<typeof postsListMongooseSchema>
>;
export const PostsListInputSchema = z
    .object({
        posts: ObjectIDSchema.array().default([]),
    })
    .default({ posts: [] });
export const PostsListModel = mongoose.model<HydratedDocument<InferSchemaType<typeof postsListMongooseSchema>>>(
    ModelNames.PostsList,
    postsListMongooseSchema
);
export * from "./postsList.zod.js"