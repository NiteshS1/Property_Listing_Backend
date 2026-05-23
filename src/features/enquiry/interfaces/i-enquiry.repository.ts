import { Enquiry } from '../entities/enquiry.entity';

export interface IEnquiryRepository {
  create(data: Partial<Enquiry>): Promise<Enquiry>;
  findByProperty(propertyId: string): Promise<Enquiry[]>;
}
