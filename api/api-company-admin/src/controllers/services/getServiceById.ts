import type { AuthRequest } from "@/middleware/auth.js";
import { ObjectIDSchema, ServiceModel } from "@spark/lib-shared"
import express from "express";
import { z } from "zod/v4";
const RequestBodyParser = z.object({ companyId: ObjectIDSchema });
export const getServiceById = async (req: AuthRequest, res: express.Response) => {
    const { companyId } = RequestBodyParser.parse(req.body);
    const service = await ServiceModel
        .findById(companyId)
        .populate('company', 'name email phone address')
        .exec();
    if (service == undefined) {
        res.status(404).json({
            success: false,
            error: 'Service not found'
        });
        return;
    }
    res.status(200).json({
        success: true,
        data: service
    });
    return;
};