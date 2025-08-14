import { ObjectIDSchema } from "../utils/zod.js";
import { z } from "zod/v4"
import type { SomeType } from "zod/v4/core";
export const CommentInputSchema = z.object({
    _id: ObjectIDSchema.optional(),
    text: z.string().nonempty("Comment text cannot be empty."),
    commenterName: z.string(),
    commenterId: ObjectIDSchema,
    date: z.date(),
    email: z.email(),
    subComments: z.lazy((): SomeType => CommentInputSchema.array()).optional(),
} as const);
export type Comment = z.infer<typeof CommentInputSchema>;
