import mongoose from "mongoose";
import { ModelNames } from "../utils/constants.js";

export const postsListMongooseSchema = new mongoose.Schema({
    posts: {
        type: [{ type: mongoose.Types.ObjectId, ref: ModelNames.Post }],
        required: true,
    },
} as const);

export type PostsListDoc = mongoose.HydratedDocument<
    mongoose.InferSchemaType<typeof postsListMongooseSchema>
>;

export const PostsListModel = mongoose.model<PostsListDoc>(
    ModelNames.PostsList,
    postsListMongooseSchema
);
export * from "./postsList.zod.js";