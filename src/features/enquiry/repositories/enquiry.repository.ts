import { Enquiry } from '../entities/enquiry.entity';
import { IEnquiryRepository } from '../interfaces/i-enquiry.repository';
import { EnquiryMapper } from '../mappers/enquiry.mapper';
import { EnquiryModel } from '../models/enquiry.model';

export class EnquiryRepository implements IEnquiryRepository {
  async create(data: Partial<Enquiry>): Promise<Enquiry> {
    const modelData = EnquiryMapper.toModel(data);
    const created = await EnquiryModel.create(modelData);
    return EnquiryMapper.toEntity(created);
  }

  async findByProperty(propertyId: string): Promise<Enquiry[]> {
    const docs = await EnquiryModel.find({ property_id: propertyId }).sort({
      createdAt: -1,
    });
    return EnquiryMapper.toEntities(docs);
  }
}
