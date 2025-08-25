import { type Response, type NextFunction } from "express";
import { type AuthRequest } from "@/middleware/auth.middleware.js";
import _ from "lodash";
import { AppError, hashPassword,ObjectIDSchema } from "@spark/lib-shared"
import {RegionalAdminModel,RegionalAdminInputSchema} from "@spark/lib-admin";

 
//zod schema
const updateRegionalManagerSchema = RegionalAdminInputSchema.pick({
    name: true,
    email:true,
    password:true
}).partial();
 
  export const updateRegionalManager = async (req: AuthRequest,res: Response,next: NextFunction) => {   
    const id = ObjectIDSchema.parse(req.params.id);
    const data = updateRegionalManagerSchema.parse(req.body);
    const check =  await RegionalAdminModel.findOne({email:data.email});
    if(check){
    return next(new AppError("email already exists", 409));
    }
    const isExist = data.password 
       ? await RegionalAdminModel.findByIdAndUpdate(id,{..._.omit(data, ["password"]),password: await hashPassword({rawPassword:data?.password}),},{new:true}).select(['-password','-isVerified']).populate('Region')
       : await RegionalAdminModel.findByIdAndUpdate(id,data,{new:true}).select(['-password','-isVerified']).populate('Region')
    
    if(!isExist){
    return next(new AppError("RegionalManager not found", 404));
    }

    res.status(200).json({ 
        state: "success",
        message: "Updated regionalManger successfully",
        RegionalManager:isExist
        });
  }