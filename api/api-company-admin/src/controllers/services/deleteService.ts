import type { AuthRequest } from "@/middleware/auth.js";
import { ObjectIDSchema, ServiceModel } from "@spark/lib-shared"
import express from "express";
import _ from "lodash";
import { z } from "zod/v4";
const RequestBodyParser = z.object({ serviceId: ObjectIDSchema });
export const deleteService = async (req: AuthRequest, res: express.Response): Promise<void> => {
    const { serviceId } = RequestBodyParser.parse(req.body);
    const service = await ServiceModel.findByIdAndDelete(serviceId);
    if (service == undefined) {
        res.status(404).json({
            success: false,
            error: 'Service not found'
        });
        return;
    }
    res.status(200).json({
        success: true,
        message: 'Service deleted successfully',
        data: service
    });
    return;
}