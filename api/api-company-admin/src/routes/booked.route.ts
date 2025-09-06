import express from "express";


import { addOrderEmployee } from "@/controllers/Order/addOrderEmployee.js";
import { updateOrderEmployee } from "@/controllers/Order/updateOrderEmployee.js";
import { getMyOrders } from "@/controllers/Order/getMyOrders.js";
import { getMyEmployee } from "@/controllers/Order/getMyEmployee.js";
import { changeStatusOrderEmployee } from "@/controllers/Order/changeStatusOrderEmployee.js";
import { changeStatusBooked } from "@/controllers/Order/changeStatusBooked.js";

//middleware
import { auth } from "@/middleware/auth.js";

const router = express.Router();
//routes
router.post("/addOrderEmployee",auth, addOrderEmployee);

router.put("/changeStatusOrderEmployee/:id",auth,changeStatusOrderEmployee);
router.put("/changeStatusBooked/:id",auth,changeStatusBooked);
router.put("/updateOrderEmployee/:id",auth, updateOrderEmployee);

router.get("/getMyEmployee",auth, getMyEmployee);
router.get("/getMyOrders", auth, getMyOrders);


export { router as BookedRoute }