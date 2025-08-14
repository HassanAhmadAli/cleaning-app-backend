import { z } from "zod/v4";

export const regionInputSchema = z.object({
    name: z.string()
})