import express from "express";
import { addRegionalManager } from "@/controllers/RegionalManagersManagement/addRegionalManager.js"
import { changeRegional } from "@/controllers/RegionalManagersManagement/chanageRegion.js"
import { changeStatusRegionalManager } from "@/controllers/RegionalManagersManagement/changeStatusManager.js"
import { delRegionalManager } from "@/controllers/RegionalManagersManagement/deleteRegionalManager.js"
import { getAllRegionalManger } from "@/controllers/RegionalManagersManagement/getAllRegionManager.js"
import { getRegionalManagerById } from "@/controllers/RegionalManagersManagement/getRegionalMangerById.js"
import { searchRegionalManger } from "@/controllers/RegionalManagersManagement/searchRegionalManager.js"
import { getRegion } from "@/controllers/RegionalManagersManagement/getRegion.js"
import { getCountManager } from "@/controllers/RegionalManagersManagement/getCountManager.js"
import { updateRegionalManager } from "@/controllers/RegionalManagersManagement/updateRegionalManager.js"
import { changeRegionStatus } from "@/controllers/RegionalManagersManagement/changeRegionStatus.js"
import auth from "@/middleware/auth.js";

const router = express.Router();

router.post("/addRegionalManager", auth, addRegionalManager);

router.put("/updateRegionalManager/:id", auth, updateRegionalManager);
router.put("/changeRegional/:id", auth, changeRegional);
router.put("/changeStatusRegionalManager/:id", auth, changeStatusRegionalManager);
router.put("/changeRegionStatus/:id", auth, changeRegionStatus);
router.delete("/deleteRegionalManager/:id", auth, delRegionalManager);
router.get("/getAllRegionalManger", auth, getAllRegionalManger);
router.get("/getRegionalManagerById/:id", auth, getRegionalManagerById);
router.get("/SearchRegionalManager", auth, searchRegionalManger);
router.get("/getAllRegion", auth, getRegion);
router.get("/getNumberManager", auth, getCountManager);

export { router as RegionManagementrouter }