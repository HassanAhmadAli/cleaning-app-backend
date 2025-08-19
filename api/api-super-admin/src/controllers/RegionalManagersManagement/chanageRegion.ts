import {type Response, type NextFunction } from "express";
import { type AuthRequest } from "@/middleware/auth.middleware.js";
import { AppError,ObjectIDSchema } from "@spark/lib-shared"
import {RegionalAdminModel,RegionalAdminInputSchema,RegionModel} from "@spark/lib-admin";
 
//zod schema
export const changeLocationInputSchema = RegionalAdminInputSchema.pick({
  region: true
});

 export const changeRegional =  async (req: AuthRequest,res: Response,next: NextFunction) => {     
    const id =ObjectIDSchema.parse(req.params.id);
    const data = changeLocationInputSchema.parse(req.body);
    const isExist =  await RegionalAdminModel.findById(id);
    if(!isExist){
     return next(new AppError("RegionalManager not found", 404));
    }
    const check = await RegionModel.findById(isExist.Region);
    let area =  await RegionModel.findOne({name:data.region});
    if(!area){
      area =  await RegionModel.create({name:data.region});
    }
    const myChech = await RegionalAdminModel.findOne({Region:area.id});
      if(myChech){
           return next(new AppError("You can not change a manager to a region where there is a manager", 409));
        }
    if(check?.name === area.name ){
     return next(new AppError("The area cannot be changed because the district manager is responsible for an area", 400));
    }
    await RegionalAdminModel.findByIdAndUpdate(id,{Region:area._id},{new:true});
    
    res.status(200).json({
         state: "success",
         message:`The location of the Regional manager has been successfully Changed to a ${data.region}`
              });
  }
