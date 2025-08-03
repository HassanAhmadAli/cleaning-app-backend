import { z } from "zod/v4"

export const UserInputSchema = z.object({
    name: z.string().min(3),
    email: z.email(),
    password: z.string().min(8),
});
export const LoginUserInputSchema = UserInputSchema.pick({
    email: true,
    password: true,
});