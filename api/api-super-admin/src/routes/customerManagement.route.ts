import express from "express";

import { changeStatusCustomer } from "@/controllers/CustomerManagement/changeStatusCustomer.js"
import { deleteCustomer } from "@/controllers/CustomerManagement/deleteCustomer.js"
import { getAllCustomer } from "@/controllers/CustomerManagement/getAllCustomer.js"
import { searchCustomers } from "@/controllers/CustomerManagement/searchCustomers.js"
import { getCustomerById } from "@/controllers/CustomerManagement/getCustomerById.js"
import { getAllComplaints } from "@/controllers/CustomerManagement/getAllComplaints.js"
import { getCountCustomer } from "@/controllers/CustomerManagement/getCountCustomer.js"
import { changeStatusComplaints } from "@/controllers/CustomerManagement/changeStatusComplaints.js"
import auth from "@/middleware/auth.js";

const router = express.Router();

router.put("/changeStatusCustomer/:id", auth, changeStatusCustomer);
router.put("/changeStatusComplaints/:id", auth, changeStatusComplaints);

router.delete("/deleteCustomer/:id", auth, deleteCustomer);

router.get("/getAllCustomer", auth, getAllCustomer);
router.get("/searchCustomers", auth, searchCustomers);
router.get("/getCustomerById/:id", auth, getCustomerById);
router.get("/getAllComplaints", auth, getAllComplaints);
router.get("/getNumberCustomer", auth, getCountCustomer);

export { router as CustomerManagementrouter }