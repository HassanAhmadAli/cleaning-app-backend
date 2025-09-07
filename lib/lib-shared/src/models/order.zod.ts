import { z } from "zod/v4";
import { ObjectIDSchema } from "../utils/zod.js";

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


export const OrderSchema = z.object({
    status: z.enum( ["Active", "Pending", "Failed","Finished"]),
    lat: z.string(),
    lng: z.string(),
    numberOfHours:z.number().positive(),
    numberOfWorkders:z.number().positive(),
    vehicleTypes: z.enum(['sedan', 'suv', 'truck', 'van', 'motorcycle']).optional(),
    bunch:ObjectIDSchema,
    service:ObjectIDSchema,
    orderDate:z.string(),
} as const);