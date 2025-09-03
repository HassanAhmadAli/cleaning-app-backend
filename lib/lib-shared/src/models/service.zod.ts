import { z } from 'zod/v4';
import mongoose from 'mongoose';
import { CarpetTypes, cleaningTypeDiscriminator, ServiceTypes, VehicleTypes } from '../utils/constants.js';
import { geoInputSchema } from './geo.zod.js';
import { ObjectIDSchema } from '../utils/zod.js';

const baseServiceSchema = z.object({
    name: z.string("Service name is required.").nonempty("Service name cannot be empty."),
    category: z.enum(Object.values(ServiceTypes)),
    pricePerManHour: z.number("Price per man-hour is required.").positive("Price must be a positive number."),
    location: geoInputSchema,
    company: ObjectIDSchema,
});

const homeCleanZodSchema = baseServiceSchema.extend({
    roomCount: z.number("Room count is required.").int().min(1, "Must have at least one room."),
    includesBathrooms: z.boolean().default(true),
    includesKitchen: z.boolean().default(true),
    category: z.literal(ServiceTypes.HOME_CLEAN).default(ServiceTypes.HOME_CLEAN),
    deepCleaningAvailable: z.boolean().default(false),
});
const carCleanZodSchema = baseServiceSchema.extend({
    vehicleTypes: z.array(z.enum(VehicleTypes),).nonempty("At least one vehicle type must be selected."),
    includesInterior: z.boolean().default(true),
    includesExterior: z.boolean().default(true),
    waxingAvailable: z.boolean().default(false),
    category: z.literal(ServiceTypes.CAR_CLEAN).optional().default(ServiceTypes.CAR_CLEAN),
});

const carpetCleanZodSchema = baseServiceSchema.extend({
    category: z.literal(ServiceTypes.CARPET_CLEAN).optional().default(ServiceTypes.CARPET_CLEAN),
    carpetTypes: z.array(z.enum(CarpetTypes)).nonempty("At least one carpet type must be selected."),
    steamCleaningAvailable: z.boolean().default(true),
    stainRemovalSpecialty: z.boolean().default(false),
    dryCleaningAvailable: z.boolean().default(false),
});

export const serviceInputSchema = z.discriminatedUnion(cleaningTypeDiscriminator, [
    homeCleanZodSchema,
    carCleanZodSchema,
    carpetCleanZodSchema,
]);
