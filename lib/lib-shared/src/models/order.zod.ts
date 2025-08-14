import { z } from "zod/v4";

export const OrderUnitSchema = z.object({
    typeOfPiece: z.string(),
    typeOfService: z.string(),
    number: z.number().positive(),
} as const);

export const OrderDetailsSchema = z.object({
    customerName: z.string().min(1),
    orderUnits: OrderUnitSchema.array().min(1),
    customerAddress: z.string().min(1),
} as const);
