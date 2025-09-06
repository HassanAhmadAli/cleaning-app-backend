import express from "express";

import { getMyRequest } from "@/controllers/Booked/getMyRequest.js"
import { getOrder } from "@/controllers/Booked/getOrder.js"
import { getDetailRequest } from "@/controllers/Booked/getDetailRequest.js"
import { changeStatusRequest } from "@/controllers/Booked/changeStatusRequest.js"
// import { resetPassword } from "@/controllers/Auth/resetPassword.js"


//middleware
import { auth } from "@/middleware/auth.js";

const router = express.Router();
//routes
router.get("/getMyRequest",auth,getMyRequest);
router.get("/getOrder/:id",auth,getOrder);
router.get("/getDetailRequest/:id",auth,getDetailRequest);

router.put("/changeStatusRequest/:id", auth, changeStatusRequest);

export { router as Bookedrouter }