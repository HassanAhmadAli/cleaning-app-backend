import type { AuthRequest } from "@/middleware/auth.js";
import { geoInputSchema, PositiveNumberSchema, ServiceModel, ServiceTypesArray } from "@spark/lib-shared"
import express from "express";
import { z } from "zod/v4";
const RequestBodyParser = z.object({
    page: PositiveNumberSchema.clone().default(1),
    limit: PositiveNumberSchema.clone().default(10),
    category: z.enum(ServiceTypesArray),
    location: geoInputSchema,
    radius: PositiveNumberSchema.clone().default(10000),
});
export const getServicesByType = async (req: AuthRequest, res: express.Response) => {
    const { limit, category, page } = RequestBodyParser.parse(req.body);
    const services = await ServiceModel
        .find({ category })
        .populate('company', 'name email')
        .limit(limit)
        .skip((page - 1) * limit);
    const total = await ServiceModel.countDocuments({ category });
    res.status(200).json({
        success: true,
        data: services,
        pagination: {
            currentPage: page,
            totalPages: Math.ceil(total / limit),
            totalServices: total
        }
    });
    return;

};