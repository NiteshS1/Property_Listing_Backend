import { Request, Response } from 'express';
import { SuccessResponse } from '../../../core/ApiResponse';
import asyncHandler from '../../../helpers/asyncHandler';
import type { AuthenticatedRequest } from '../../../helpers/authorization';
import validator, { ValidationSource } from '../../../helpers/validator';
import { CreateEnquiryDTO } from '../dtos/enquiry.dto';
import { IEnquiryService } from '../interfaces/i-enquiry.service';
import { EnquiryService } from '../services/enquiry.service';
import { EnquiryValidation } from '../validations/enquiry.validation';

export class EnquiryController {
  private service: IEnquiryService;

  constructor() {
    this.service = new EnquiryService();
  }

  submitEnquiry = [
    validator(EnquiryValidation.create, ValidationSource.BODY),
    asyncHandler(async (req: Request, res: Response) => {
      const data = new CreateEnquiryDTO(req.body);
      const result = await this.service.submitEnquiry(data);
      new SuccessResponse('Enquiry submitted successfully', result).send(res);
    }),
  ];

  listPropertyEnquiries = [
    validator(EnquiryValidation.propertyId, ValidationSource.PARAM),
    asyncHandler(async (req: Request, res: Response) => {
      const { userId } = req as AuthenticatedRequest;
      const result = await this.service.listEnquiriesForProperty(
        req.params.propertyId,
        userId,
      );
      new SuccessResponse('Enquiries fetched successfully', result).send(res);
    }),
  ];
}
