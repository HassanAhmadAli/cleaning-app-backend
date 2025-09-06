import express from "express";

import { addOrder } from "@/controllers/Orders/addOrder.js"
import { deleteOrder } from "@/controllers/Orders/deleteOrder.js"
import { getAllOrder } from "@/controllers/Orders/getAllOrder.js"
import { getAllOrderBycategory } from "@/controllers/Orders/getAllOrderBycategory.js"
import { getAllService } from "@/controllers/Orders/getAllService.js"
import { getOrderById } from "@/controllers/Orders/getOrderById.js"
import { updateOrder } from "@/controllers/Orders/updateOrder.js"
import {  getBunch} from "@/controllers/Orders/getBunch.js"
import {  getBunchByIdService} from "@/controllers/Orders/getBunchByIdService.js"
import {  getAllOrderPending} from "@/controllers/Orders/getAllOrderPending.js"
import {  getAllOrderFinished} from "@/controllers/Orders/getAllOrderFinished.js"

//middleware
import { auth } from "@/middleware/auth.js";

const router = express.Router();
//routes
router.post("/addOrder",auth,addOrder);
router.delete("/deleteOrder/:id",auth,deleteOrder);

router.get("/getAllOrder",auth,getAllOrder);
router.get("/getAllOrderBycategory",auth,getAllOrderBycategory);
router.get("/getAllService",auth,getAllService);
router.get("/getAllOrderPending",auth,getAllOrderPending);
router.get("/getAllOrderFinished",auth,getAllOrderFinished);
router.get("/getOrderById/:id", auth, getOrderById);
router.get("/getBunch/:id", auth, getBunch);
router.get("/getBunchByIdService/:id", auth, getBunchByIdService);

router.put("/updateOrder/:id",auth,updateOrder);



export { router as Orderrouter }