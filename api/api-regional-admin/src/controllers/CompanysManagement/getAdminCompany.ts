import { type Response, type NextFunction } from 'express';
import { type AuthRequest } from "@/middleware/auth.middleware.js";
import { ObjectIDSchema,AppError,CompanyModel} from '@spark/lib-shared';
import { CompanyAdminModel,RegionalAdminModel} from '@spark/lib-admin';

 export const getAdminCompany =  async (req: AuthRequest,res: Response,next:NextFunction) => {
  
  const companyId = ObjectIDSchema.parse(req.params.id);
  const adminRegion = await RegionalAdminModel.findById(req.id);
  const company = await CompanyModel.findById(companyId);
      if(!company){
               return next(new AppError("Company not found", 404));
      }
  
      if(!company?.Region.equals(adminRegion?.Region)){
              return next(new AppError("You can not fetch a company Admin that is not in your Region", 403));
      }
  const admin = await CompanyAdminModel.findOne({companyId:companyId}).select(['-password','-isVerified']).populate('companyId','name catchPhrase commercialRegister');
  if(!admin){
         return next(new AppError("Company not found", 404));
  }
    res.status(200).json({
      state: "success",
      message: "fetch  Admin Companys successfully",
      AdminCompanys:admin
    });
  }