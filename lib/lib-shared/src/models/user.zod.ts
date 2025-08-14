import { z } from "zod/v4"
import { PasswordString } from "../utils/zod.js";

export const UserInputSchema = z.object({
    name: z.string().min(3),
    email: z.email(),
    password: PasswordString,
} as const);
export const LoginUserInputSchema = UserInputSchema.pick({
    email: true,
    password: true,
} as const);