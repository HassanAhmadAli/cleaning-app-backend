import type { AuthRequest } from "@/middleware/auth.js";
import { getServiceModel, serviceInputSchema } from "@spark/lib-shared"
import express from "express";
const RequestBodyParser = serviceInputSchema;

export const createService = async (req: AuthRequest, res: express.Response, _next: express.NextFunction) => {
    const { admin } = req;
    const { companyId } = admin!;
    const serviceData = RequestBodyParser.parse({ ...req.body, companyId });
    const ServiceModel = getServiceModel(serviceData.category);
    const service = new ServiceModel(serviceData);
    await service.save();
    res.status(201).json({
        success: true,
        data: service,
        message: 'Service created successfully'
    });
};