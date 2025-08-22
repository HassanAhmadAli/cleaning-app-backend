import express from "express";

import { changeStatusAdminCompany } from "@/controllers/CompanysManagement/changeStatusAdminCompany.js"
import { deleteCompany } from "@/controllers/CompanysManagement/deleteCompany.js"
import { getAllCompanys } from "@/controllers/CompanysManagement/getAllCompanys.js"
import { searchCompanys } from "@/controllers/CompanysManagement/searchCompanys.js"
import { getAdminCompany } from "@/controllers/CompanysManagement/getAdminCompany.js"
import { getCountCompany } from "@/controllers/CompanysManagement/getCountCompany.js"
import { getSuggestion } from "@/controllers/CompanysManagement/getSuggestion.js"

import auth from "@/middleware/auth.middleware.js";

const router = express.Router();


router.put("/changeStatusAdminCompany/:id",auth,changeStatusAdminCompany);

router.delete("/deleteCompany/:id",auth,deleteCompany);

router.get("/getAllCompanys",auth,getAllCompanys);
router.get("/searchCompanys",auth,searchCompanys);
router.get("/getAdminCompany/:id",auth,getAdminCompany);
router.get("/getNumberCompany",auth,getCountCompany);
router.get("/getSuggestion",auth,getSuggestion);

export { router as CompanyManagementrouter }