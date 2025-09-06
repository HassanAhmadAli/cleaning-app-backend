import express from "express";


import { addService } from "@/controllers/ServicesCompany/addService.js";
import { getMyService } from "@/controllers/ServicesCompany/getMyService.js";
import { updateService } from "@/controllers/ServicesCompany/updateService.js";
import { getServiceById } from "@/controllers/ServicesCompany/getServiceById.js";

//middleware
import { auth } from "@/middleware/auth.js";

const router = express.Router();
//routes
router.post("/addService", auth,addService);

router.put("/updateService/:id",auth, updateService);


router.get("/getMyService", auth, getMyService);
router.get("/getServiceById/:id", auth, getServiceById);

export { router as ServiceCompanyRoute }