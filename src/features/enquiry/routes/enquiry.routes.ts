import { Router } from 'express';
import { agentGuard } from '../../../helpers/agentGuard';
import { EnquiryController } from '../controllers/enquiry.controller';

const router = Router();
const controller = new EnquiryController();

/**
 * @swagger
 * /v1/enquiries:
 *   post:
 *     summary: Submit an enquiry for a property (public)
 *     description: Home seekers can submit enquiries without authentication.
 *     tags: [Enquiries]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateEnquiryRequest'
 *     responses:
 *       200:
 *         description: Enquiry submitted successfully
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/SuccessResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       $ref: '#/components/schemas/Enquiry'
 *       400:
 *         $ref: '#/components/responses/BadRequest'
 *       404:
 *         $ref: '#/components/responses/NotFound'
 */
router.post('/', controller.submitEnquiry);

/**
 * @swagger
 * /v1/enquiries/property/{propertyId}:
 *   get:
 *     summary: List enquiries for a property (agent only, own listing)
 *     tags: [Enquiries]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: propertyId
 *         required: true
 *         schema:
 *           type: string
 *         description: Property ID
 *         example: 507f1f77bcf86cd799439012
 *     responses:
 *       200:
 *         description: Enquiries fetched successfully
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/SuccessResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       type: array
 *                       items:
 *                         $ref: '#/components/schemas/Enquiry'
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 *       403:
 *         $ref: '#/components/responses/Forbidden'
 *       404:
 *         $ref: '#/components/responses/NotFound'
 */
router.get(
  '/property/:propertyId',
  ...agentGuard,
  ...controller.listPropertyEnquiries,
);

export default router;
