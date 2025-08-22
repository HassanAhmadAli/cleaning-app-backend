import {type Response } from "express";
import { type AuthRequest } from "@/middleware/auth.middleware.js";
import { paginate } from "@/utils/paginate.js";
import { CompanyModel} from '@spark/lib-shared';


 export const searchCompanys =  async (req: AuthRequest,res: Response) => {

 const page = parseInt(req.query.page as string) ||1;
 const limit =parseInt(req.query.limit as string) ||10;
 const {name,Region} = req.query;
   let query:any ={}
   if(!name){
    Region
    ? query = {
        Region:Region
    }   
    :query = {}
}else{
    Region
    ?query = {
     name:{$regex : name, $options:'i'},
     Region:Region }
    :query = {
         name:{$regex : name, $options:'i'}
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