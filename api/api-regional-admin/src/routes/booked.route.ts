import express from "express";

import { getBookedByIdCompany } from "@/controllers/Booked/getBookedByIdCompany.js"

//middleware
import auth from "@/middleware/auth.js"

const router = express.Router();
//routes
router.get("/getBookedByIdCompany/:id",auth, getBookedByIdCompany);


export { router as Bookedrouter }