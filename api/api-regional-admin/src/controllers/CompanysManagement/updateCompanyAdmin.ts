import { type NextFunction, type Response} from "express";
import { type AuthRequest } from "@/middleware/auth.middleware.js";
import _ from "lodash";

import {RegionalAdminModel,CompanyAdminInputSchema,CompanyAdminModel} from "@spark/lib-admin"
import {CompanyModel,AppError,ObjectIDSchema,hashPassword} from "@spark/lib-shared"




//zod schema
const updatecompanyAdminInputSchema = CompanyAdminInputSchema.pick({
    name:true,
    email:true,
    password:true
}).partial();

export const updateCompanyAdmin = async (req: AuthRequest, res: Response,next:NextFunction) => {
    const id = req.id;
    const CompanyId = ObjectIDSchema.parse(req.params.id);
    const data = updatecompanyAdminInputSchema.parse(req.body);
    
    const region = await RegionalAdminModel.findById(id);
    const company = await CompanyModel.findById(CompanyId);
    if(!company){return next(new AppError("Company not found", 404));}
    const check = await CompanyModel.findOne({_id:CompanyId,Region:region?.Region});
    if(!check){
            return next(new AppError("You can not modify a company Admin that is not in your Region", 403));
    }
    const emails =  await CompanyAdminModel.findOne({email:data.email});
    if(emails){
    return next(new AppError("email already exists", 409));
    }
    const edit = 
    data.password
    ? await CompanyAdminModel.findOneAndUpdate({companyId:CompanyId},{ ..._.omit(data, ["password"]),password: await hashPassword({rawPassword:data?.password}),},{new:true}).select(['-password','-isVerified']).populate('companyId','name')
    : await CompanyAdminModel.findOneAndUpdate({companyId:CompanyId},data,{new:true}).select(['-password','-isVerified']).populate('companyId','name')
    if(!edit){
            return next(new AppError("Company Admin not found", 404));
   }

   res.status(200).json({ 
        state: "success",
        message: "updated company Admin successfully",
        companyAdmin:edit

        });
}