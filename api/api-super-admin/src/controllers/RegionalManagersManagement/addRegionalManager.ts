import { type Response, type NextFunction } from "express";
import { type AuthRequest } from "@/middleware/auth.middleware.js";
import _ from "lodash";
import { AppError, hashPassword } from "@spark/lib-shared"
import {RegionalAdminModel,RegionalAdminInputSchema,RegionModel} from "@spark/lib-admin";
 
 
  export const addRegionalManager = async (req: AuthRequest,res: Response,next: NextFunction) => {    
    const data = RegionalAdminInputSchema.parse(req.body);
    const isExist =  await RegionalAdminModel.findOne({email:data.email});
    if(isExist){
    return next(new AppError("RegionalManager already exists", 409));
    }

    let Region =  await RegionModel.findOne({name:data.region});
    if(!Region){
       Region = await RegionModel.create({name:data.region});
    }
    const chech = await RegionalAdminModel.findOne({Region:Region._id});
    if(chech){
       return next(new AppError("You can not add another manager in a region", 409));
    }
    const RegioalManager = new RegionalAdminModel({
      ..._.omit(data, ["password"]),
      password: await hashPassword({rawPassword:data.password}),
      Region:Region._id,
      isVerified:true
    });
    await RegioalManager.save();
     
    res.status(201).json({ 
        state: "success",
        message: "Added regionalManger successfully",

        });
  }