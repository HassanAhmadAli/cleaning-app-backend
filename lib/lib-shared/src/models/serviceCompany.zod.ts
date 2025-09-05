import { z } from 'zod/v4';
import {  ServiceTypes } from '../utils/constants.js';
import { ObjectIDSchema } from "../utils/zod.js";

export const baseServiceSchema = z.object({
    company: ObjectIDSchema.optional(),
    category: z.enum(Object.values(ServiceTypes)),
    pricePerHour: z.number("Price per man-hour is required.").positive("Price must be a positive number."),

}as const);

