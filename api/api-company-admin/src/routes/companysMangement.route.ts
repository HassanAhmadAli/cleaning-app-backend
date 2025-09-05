import express from "express";


import { getMyCompany } from "@/controllers/CompanysManagement/getMyCompany.js"
import { updateMyCompany } from "@/controllers/CompanysManagement/updateMyCompany.js"
import { addinfoCompany } from "@/controllers/CompanysManagement/addinfoCompany.js"


//middleware
import { auth } from "@/middleware/auth.js";

const router = express.Router();
//routes
router.get("/getMyCompany",auth, getMyCompany);
router.put("/updateMyCompany",auth, updateMyCompany);
router.put("/addinfoCompany",auth, addinfoCompany);

export { router as CompanysMangementroute }