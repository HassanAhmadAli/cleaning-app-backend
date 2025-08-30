import express from "express";

import { changeStatusAdminCompany } from "@/controllers/CompanysManagement/changeStatusAdminCompany.js"
import { getMyCompanys } from "@/controllers/CompanysManagement/getMyCompanys.js"
import { searchCompanys } from "@/controllers/CompanysManagement/searchCompanys.js"
import { getAdminCompany } from "@/controllers/CompanysManagement/getAdminCompany.js"
import { getCountCompany } from "@/controllers/CompanysManagement/getCountCompany.js"
import { getAllComplaints } from "@/controllers/CompanysManagement/getAllComplaints.js"
import { addCompanyAdmin } from "@/controllers/CompanysManagement/addCompanyAdmin.js"
import { updateCompany } from "@/controllers/CompanysManagement/updateCompany.js"
import { updateCompanyAdmin } from "@/controllers/CompanysManagement/updateCompanyAdmin.js"
import { changeStatusComplaints } from "@/controllers/CompanysManagement/changeStatusComplaints.js"

import auth from "@/middleware/auth.js";
import { upload } from "@spark/lib-shared";



const router = express.Router();

router.post("/addCompanyAdmin", auth, upload.single("catchPhrase"), addCompanyAdmin);

router.put("/changeStatusAdminCompany/:id", auth, changeStatusAdminCompany);
router.put("/updateCompany/:id", auth, upload.single("catchPhrase"), updateCompany);
router.put("/updateCompanyAdmin/:id", auth, updateCompanyAdmin);
router.put("/changeStatusComplaints/:id", auth, changeStatusComplaints);

router.get("/getMyCompanys", auth, getMyCompanys);
router.get("/searchCompanys", auth, searchCompanys);
router.get("/getAdminCompany/:id", auth, getAdminCompany);
router.get("/getNumberCompany", auth, getCountCompany);
router.get("/getAllComplaints", auth, getAllComplaints);

export { router as CompanyManagementrouter }