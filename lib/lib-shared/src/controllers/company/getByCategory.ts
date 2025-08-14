import express from "express"
import { CompanyModel } from "../../models/company.js";
import { z } from "zod/v4";
const InputSchema = z.object({
    category: z.string()
})
export const getCompaniesByCategory = async (req: express.Request, res: express.Response, next: express.NextFunction) => {
    const { category } = InputSchema.parse(req.body);
    const companies = await CompanyModel.find({ category });
    res.json(companies);
}