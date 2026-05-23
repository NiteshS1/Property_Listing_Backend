import { ForbiddenError, NotFoundError } from '../../../core/ApiError';
import { PropertyRepository } from '../../property/repositories/property.repository';
import { CreateEnquiryDTO } from '../dtos/enquiry.dto';
import { Enquiry } from '../entities/enquiry.entity';
import { IEnquiryRepository } from '../interfaces/i-enquiry.repository';
import { IEnquiryService } from '../interfaces/i-enquiry.service';
import { EnquiryRepository } from '../repositories/enquiry.repository';

export class EnquiryService implements IEnquiryService {
  private repository: IEnquiryRepository;
  private propertyRepository: PropertyRepository;

  constructor() {
    this.repository = new EnquiryRepository();
    this.propertyRepository = new PropertyRepository();
  }

  async submitEnquiry(data: CreateEnquiryDTO): Promise<Enquiry> {
    data.validate();
    const property = await this.propertyRepository.findById(data.property_id);
    if (!property) {
      throw new NotFoundError('Property not found');
    }
    return this.repository.create({
      property_id: data.property_id,
      name: data.name,
      email: data.email,
      phone: data.phone,
      message: data.message,
    });
  }

  async listEnquiriesForProperty(
    propertyId: string,
    agentId: string,
  ): Promise<Enquiry[]> {
    const property = await this.propertyRepository.findById(propertyId);
    if (!property) {
      throw new NotFoundError('Property not found');
    }
    if (property.agent_id !== agentId) {
      throw new ForbiddenError('You can only view enquiries for your listings');
    }
    return this.repository.findByProperty(propertyId);
  }
}
