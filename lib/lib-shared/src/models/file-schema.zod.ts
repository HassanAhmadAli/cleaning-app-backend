import { z } from "zod/v4"
import { ObjectIDSchema } from "../utils/zod.js";
export const FileSchema = z.object({
    _id: ObjectIDSchema.optional(),
    originalname: z.string().min(1, "name is required"),
    mimetype: z.enum(['image/jpeg', 'image/peg', 'image/jpg', 'image/gif', 'image/webp'], "it must be a image jpeg|jpg|png|gif|webp"),
    size: z.number().max(5 * 1024 * 1024, "Maximum image size")
});