import type { AuthRequest } from "@/middleware/auth.js";
import { getServiceModel, ObjectIDSchema, PositiveNumberSchema, ServiceModel } from "@spark/lib-shared"
import express from "express";
import { z } from "zod/v4";
const RequestBodyParser = z.object({
    page: PositiveNumberSchema.clone().default(1),
    limit: PositiveNumberSchema.clone().default(10),
    companyId: ObjectIDSchema
});
export const getServicesByCompany = async (req: AuthRequest, res: express.Response) => {
    const { page, limit, companyId } = RequestBodyParser.parse(req.body);
    const services = await ServiceModel
        .find({ company: companyId })
        .populate('company', 'name email')
        .limit(limit)
        .skip((page - 1) * limit);
    const total = await ServiceModel.countDocuments({ company: companyId });
    res.status(200).json({
        success: true,
        data: services,
        pagination: {
            currentPage: page,
            totalPages: Math.ceil(total / limit),
            totalServices: total
        }
    });
};