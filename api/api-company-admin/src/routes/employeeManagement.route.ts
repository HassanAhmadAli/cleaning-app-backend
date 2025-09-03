import express from "express";


import { addEmployee } from "@/controllers/EmployeeManagement/addEmployee.js"
import { updateEmployee } from "@/controllers/EmployeeManagement/updateEmployee.js"
import { deleteEmployee } from "@/controllers/EmployeeManagement/deleteEmployee.js"
import { getAllEmployee } from "@/controllers/EmployeeManagement/getAllEmployee.js"
import { getCountEmployee} from "@/controllers/EmployeeManagement/getCountEmployee.js"
import {getEmployeeById } from "@/controllers/EmployeeManagement/getEmployeeById.js"
import {changeBlockedEmployee } from "@/controllers/EmployeeManagement/changeBlockedEmployee.js"

//middleware
import { auth } from "@/middleware/auth.js";

const router = express.Router();
//routes
router.post("/addEmployee", auth,addEmployee);

router.delete("/deleteEmployee/:id",auth,deleteEmployee);

router.put("/updateEmployee/:id",auth,updateEmployee);
router.put("/changeBlockedEmployee/:id",auth,changeBlockedEmployee);

router.get("/getAllEmployee", auth,getAllEmployee );
router.get("/getCountEmployee", auth,getCountEmployee );
router.get("/getEmployeeById/:id", auth,getEmployeeById );


export { router as EmployeeManagementroute }