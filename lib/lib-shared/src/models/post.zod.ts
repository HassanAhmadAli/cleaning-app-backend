import { z } from "zod/v4";
import { ObjectIDSchema } from "../utils/zod.js";
import {
    PostCategoryEnum
} from "../utils/constants.js";
export const PostOutputSchema = z.object({
    _id: ObjectIDSchema.optional(),
    author: ObjectIDSchema,
    title: z.string(),
    body: z.string(),
    commentsList: ObjectIDSchema.array().default([]),
    category: z.enum(Object.values(PostCategoryEnum)),
} as const);
export const PostInputSchema = PostOutputSchema;