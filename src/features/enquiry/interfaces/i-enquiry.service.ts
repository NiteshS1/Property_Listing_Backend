import { CreateEnquiryDTO } from '../dtos/enquiry.dto';
import { Enquiry } from '../entities/enquiry.entity';

export interface IEnquiryService {
  submitEnquiry(data: CreateEnquiryDTO): Promise<Enquiry>;
  listEnquiriesForProperty(propertyId: string, agentId: string): Promise<Enquiry[]>;
}
