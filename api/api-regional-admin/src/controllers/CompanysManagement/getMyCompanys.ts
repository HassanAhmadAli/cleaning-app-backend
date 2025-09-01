import { type Response } from "express";
import { type AuthRequest } from "@/middleware/auth.js";
import { paginate } from "@spark/lib-shared"
import { RegionalAdminModel } from "@spark/lib-admin"
import { CompanyModel, ObjectIDSchema } from '@spark/lib-shared';

export const getMyCompanys = async (req: AuthRequest, res: Response) => {

  const page = parseInt(req.query.page as string) || 1;
  const limit = parseInt(req.query.limit as string) || 10;
  const id = ObjectIDSchema.parse(req.id);

  const region = await RegionalAdminModel.findById(id);

  const company = await paginate({
    model: CompanyModel,
    filter: { Region: region?.Region },
    page,
    limit,
    populate: 'Region'

  });
  res.status(200).json({
    state: "success",
    message: "fetch  Companys successfully",
    Companys: company
  });
}