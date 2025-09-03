import express from "express";


import { addBunch } from "@/controllers/Bunch/addBunch.js"
import { deleteBunch } from "@/controllers/Bunch/deleteBunch.js"
import { updateBunch } from "@/controllers/Bunch/updateBunch.js"
import { getAllBunch } from "@/controllers/Bunch/getAllBunch.js"
import {getBunchById } from "@/controllers/Bunch/getBunchById.js"



//middleware
import { auth } from "@/middleware/auth.js";

const router = express.Router();
//routes
router.post("/addBunch", auth,addBunch);

router.delete("/deleteBunch/:id",auth,deleteBunch);

router.put("/updateBunch/:id",auth,updateBunch);


router.get("/getAllBunch", auth,getAllBunch );
router.get("/getBunchById/:id", auth,getBunchById );
export { router as Bunchrouter }