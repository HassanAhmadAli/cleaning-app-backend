import { type Response } from "express";
import { type AuthRequest } from "@/middleware/auth.js";
import { ObjectIDSchema, } from "@spark/lib-shared"
import { CompanyAdminModel } from "@spark/lib-admin"

export const getMyProfile = async (req: AuthRequest, res: Response) => {
  const id = ObjectIDSchema.parse(req.id);
  const myprofile = await CompanyAdminModel.findById(id).select(['name', 'email', 'image', 'createdAt', 'status']).populate('companyId', 'name catchPhrase');

  res.status(200).json({
    state: "Success",
    message: "Your account information has been successfully brought in",
    data: myprofile,
  });
}