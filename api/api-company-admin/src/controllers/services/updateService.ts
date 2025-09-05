import type { AuthRequest } from "@/middleware/auth.js";
import { AppError, getServiceModel, ObjectIDSchema, partialServiceInputSchema, ServiceModel } from "@spark/lib-shared"
import express from "express";
import { z } from "zod/v4";

const RequestBodyParser = z.object({
    serviceId: ObjectIDSchema,
    updatedData: partialServiceInputSchema
});
export const updateService = async (req: AuthRequest, res: express.Response, next: express.NextFunction) => {
    const body = RequestBodyParser.parse(req.body);
    const { serviceId, updatedData } = body;
    const { category } = updatedData;
    const service = await ServiceModel.findById(serviceId);
    if (service == undefined) {
        return next(new AppError("Service Not Found", 404));
    }
    if (category && category !== service.category) {
        await ServiceModel.findByIdAndDelete(serviceId);
        const serviceModel = getServiceModel(category);
        const newService = new serviceModel({
            ...service.toObject(),
            ...updatedData,
            _id: serviceId
        });
        await newService.save();
        const updatedService = await serviceModel
            .findById(serviceId)
            .populate('company', 'name email').exec();
        res.status(200).json({
            success: true,
            data: updatedService!.toObject(),
            message: 'Service updated successfully'
        });
        return;
    }

    // Normal update for same category
    const updatedService = await ServiceModel
        .findByIdAndUpdate(
            serviceId,
            updatedData,
            {
                new: true,
                runValidators: true
            }
        )
        .populate('company', 'name email');

    res.status(200).json({
        success: true,
        data: updatedService,
        message: 'Service updated successfully'
    });

};