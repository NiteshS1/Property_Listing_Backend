import { BadRequestError } from '../../../core/ApiError';
import { Enquiry } from '../entities/enquiry.entity';

export class CreateEnquiryDTO implements Partial<Enquiry> {
  property_id!: string;
  name!: string;
  email!: string;
  phone!: string;
  message!: string;

  constructor(data: Partial<CreateEnquiryDTO>) {
    Object.assign(this, data);
  }

  validate() {
    if (!this.property_id) {
      throw new BadRequestError('Property ID is required');
    }
    if (!this.name?.trim()) {
      throw new BadRequestError('Name is required');
    }
    if (!this.email?.trim()) {
      throw new BadRequestError('Email is required');
    }
    if (!this.phone?.trim()) {
      throw new BadRequestError('Phone is required');
    }
    if (!this.message?.trim()) {
      throw new BadRequestError('Message is required');
    }
  }
}
