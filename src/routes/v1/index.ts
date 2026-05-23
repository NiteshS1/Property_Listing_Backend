import express from 'express';
import authRoutes from '../../features/auth/routes/auth.routes';
import propertyRoutes from '../../features/property/routes/property.routes';
import enquiryRoutes from '../../features/enquiry/routes/enquiry.routes';

const router = express.Router();

router.use('/auth', authRoutes);
router.use('/properties', propertyRoutes);
router.use('/enquiries', enquiryRoutes);

export default router;
