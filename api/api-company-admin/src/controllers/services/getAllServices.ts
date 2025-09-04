import { PositiveNumberSchema, ObjectIDSchema, ServiceModel, ServiceTypesArray } from "@spark/lib-shared"
import express from "express";
import { z } from "zod/v4";
const RequestBodyParser = z.object({
    category: z.enum(ServiceTypesArray),
    company: ObjectIDSchema,
    page: PositiveNumberSchema.clone().default(1),
    limit: PositiveNumberSchema.clone().default(10),
    sort: z.string().default("-createdAt")
});
export const getAllServices = async (req: express.Request, res: express.Response, _next: express.NextFunction) => {
    const { category, company, page, limit, sort } = RequestBodyParser.parse(req.body);
    const filter: Record<string, any> = {};
    if (category) filter.category = category;
    if (company) filter.company = company;
    const services = await ServiceModel
        .find(filter)
        .populate('company', 'name email')
        .sort(sort)
        .limit(limit)
        .skip((page - 1) * limit)
        .exec();
    const total = await ServiceModel.countDocuments(filter);
    res.status(200).json({
        success: true,
        data: services,
        pagination: {
            currentPage: page,
            totalPages: Math.ceil(total / limit),
            totalServices: total,
            hasNextPage: page < Math.ceil(total / limit),
            hasPrevPage: page > 1
        }
    });
    return;
};