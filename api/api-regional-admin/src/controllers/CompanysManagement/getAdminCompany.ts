import { type Response, type NextFunction } from 'express';
import { type AuthRequest } from "@/middleware/auth.middleware.js";
import { ObjectIDSchema,AppError} from '@spark/lib-shared';
import { CompanyAdminModel} from '@spark/lib-admin';

 export const getAdminCompany =  async (req: AuthRequest,res: Response,next:NextFunction) => {
 
  const companyId = ObjectIDSchema.parse(req.params.id);
  const admin = await CompanyAdminModel.findOne({companyId:companyId}).select(['-password','-isVerified']).populate('companyId','name catchPhrase');
  if(!admin){
         return next(new AppError("Company not found", 404));
  }
    res.status(200).json({
      state: "success",
      message: "fetch  Admin Companys successfully",
      AdminCompanys:admin
    });
  }