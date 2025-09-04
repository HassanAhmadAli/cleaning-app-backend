import express from 'express';
import { createService } from '@/controllers/services/createService.js';
import { deleteService } from '@/controllers/services/deleteService.js';
import { getAllServices } from '@/controllers/services/getAllServices.js';
import { getServiceById } from '@/controllers/services/getServiceById.js';
import { getServicesByCompany } from '@/controllers/services/getServicesByCompany.js';
// todo: 
// import { getServicesByLocation } from '@/controllers/services/getServicesByLocation.js';
import { getServicesByType } from '@/controllers/services/getServicesByType.js';
import { updateService } from '@/controllers/services/updateService.js';
import { auth } from '@/middleware/auth.js';

const router = express.Router();
router.post('/create', auth, createService);
router.post('/get/allServices', auth, getAllServices);
router.post('/get/byId', auth, getServiceById);
router.post('/update', auth, updateService);
router.post('/delete', auth, deleteService);
router.post('/get/byType', auth, getServicesByType);
router.post('/get/byCompany', auth, getServicesByCompany);
// router.post('/get/nearby', getServicesByLocation);
export { router as ServicesRoute }