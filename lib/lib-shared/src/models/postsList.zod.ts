import { z } from "zod/v4";
import { ObjectIDSchema } from "../utils/zod.js";
export const PostsListInputSchema = z.object({
    _id: ObjectIDSchema.optional(),
    posts: ObjectIDSchema.array().default([]),
}).default({ posts: [] });