import express from "express";

import { changeStatusAdminCompany } from "@/controllers/CompanysManagement/changeStatusAdminCompany.js"
import { getMyCompanys } from "@/controllers/CompanysManagement/getMyCompanys.js"
import { searchCompanys } from "@/controllers/CompanysManagement/searchCompanys.js"
import { getAdminCompany } from "@/controllers/CompanysManagement/getAdminCompany.js"
import { getCountCompany } from "@/controllers/CompanysManagement/getCountCompany.js"
import { getAllComplaints } from "@/controllers/CompanysManagement/getAllComplaints.js"

import auth from "@/middleware/auth.middleware.js";

const router = express.Router();


router.put("/changeStatusAdminCompany/:id",auth,changeStatusAdminCompany);



router.get("/getMyCompanys",auth,getMyCompanys);
router.get("/searchCompanys",auth,searchCompanys);
router.get("/getAdminCompany/:id",auth,getAdminCompany);
router.get("/getNumberCompany",auth,getCountCompany);
router.get("/getAllComplaints",auth,getAllComplaints);

export { router as CompanyManagementrouter }