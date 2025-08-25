import {type Response } from "express";
import { type AuthRequest } from "@/middleware/auth.middleware.js";
import { paginate } from "@/utils/paginate.js";
import { CompanyModel} from '@spark/lib-shared';
import {RegionalAdminModel} from "@spark/lib-admin"


 export const searchCompanys =  async (req: AuthRequest,res: Response) => {

 const page = parseInt(req.query.page as string) ||1;
 const limit =parseInt(req.query.limit as string) ||10;
 const {name} = req.query;

  const region = await RegionalAdminModel.findById(req.id);
  
 let query:any ={}

   if(name){
    query={
      name:{$regex : name, $options:'i'},
      Region:region?.Region
       }

    }
   
    const company = await paginate({
        model:CompanyModel,
        filter:query,
        page,
        limit,
        populate:'Region'
        
    }) ;
    res.status(200).json({
      state: "success",
      message: "fetch All  Companys successfully",
      Companys:company
    });
  }