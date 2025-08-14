import { z } from "zod/v4";
import { ObjectIDSchema } from "../utils/zod.js";
export const PostsListInputSchema = z
    .object({
        posts: ObjectIDSchema.array().default([]),
    } as const)
    .default({ posts: [] } as const);