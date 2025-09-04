//todo: 
// import type { AuthRequest } from "@/middleware/auth.js";
// import { geoInputSchema, PositiveNumberSchema, ServiceModel, ServiceTypesArray } from "@spark/lib-shared"
// import express from "express";
// import { z } from "zod/v4";
// //todo: 
// const RequestBodyParser = z.object({
//     category: z.enum(ServiceTypesArray),
//     page: PositiveNumberSchema.clone().default(1),
//     limit: PositiveNumberSchema.clone().default(10),
//     location: geoInputSchema,
//     radius: PositiveNumberSchema.clone().default(10000),
// });
// type x = z.infer<typeof RequestBodyParser>["category"]
// export const getServicesByLocation = async (req: AuthRequest, res: express.Response) => {
//     const { category, location, radius, page, limit } = RequestBodyParser.parse(req.body);
//     const filter = {
//         location: {
//             $near: {
//                 $geometry: {
//                     type: 'Point',
//                     coordinates: [longitude, latitude]
//                 },
//                 $maxDistance: parseInt(radius)
//             }
//         }
//     };
//     if (category) filter.category = category;
//     const services = await ServiceModel
//         .find(filter)
//         .populate('company', 'name email')
//         .limit(limit)
//         .skip((page - 1) * limit);
//     res.status(200).json({
//         success: true,
//         data: services,
//         count: services.length
//     });
// };