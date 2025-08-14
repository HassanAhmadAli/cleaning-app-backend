import express from "express"
import { CompanyModel } from "../../models/company.js"
export const getAllCompanies = async (_req: express.Request, res: express.Response, _next: express.NextFunction) => {
    const Companies = await CompanyModel.find().exec();
    res.json({ Companies });
    return;
}