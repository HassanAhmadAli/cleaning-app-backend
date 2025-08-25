import {type Response } from "express";
import { type AuthRequest } from "@/middleware/auth.middleware.js";
import { complaintsCompanyModel,CompanyModel} from "@spark/lib-shared"
import { paginate } from "@/utils/paginate.js";
import { RegionalAdminModel} from '@spark/lib-admin';
import mongoose from "mongoose";


 export const getAllComplaints =  async (req: AuthRequest,res: Response) => {
    const page = parseInt(req.query.page as string) ||1;
    const limit =parseInt(req.query.limit as string) ||10;
    const admin  = await RegionalAdminModel.findById(req.id);
    const companies = await CompanyModel.find({Region:admin?.Region}).select('_id')
    const companiesId = companies.map(c=>new mongoose.Types.ObjectId(c._id));
    const complaint = await paginate({
        model:complaintsCompanyModel,
        filter:{companyId:{$in:companiesId}},
        page,
        limit,
        populate:'customerId companyId companyId',
        selPopulate:'name email catchPhrase  '
    }) ;
    res.status(200).json({
      state: "success",
      message: "Companys complaints have been brought",
      CompanyComplaints:complaint
    });
  }