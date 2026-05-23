import { Enquiry } from '../entities/enquiry.entity';
import { IEnquiryDocument } from '../models/enquiry.model';

export class EnquiryMapper {
  static toEntity(doc: IEnquiryDocument): Enquiry {
    return new Enquiry({
      id: doc._id.toString(),
      property_id: doc.property_id.toString(),
      name: doc.name,
      email: doc.email,
      phone: doc.phone,
      message: doc.message,
      createdAt: doc.createdAt,
      updatedAt: doc.updatedAt,
    });
  }

  static toModel(entity: Partial<Enquiry>): Partial<IEnquiryDocument> {
    const model: Record<string, unknown> = { ...entity };
    if (entity.id) {
      model._id = entity.id;
      delete model.id;
    }
    return model;
  }

  static toEntities(docs: IEnquiryDocument[]): Enquiry[] {
    return docs.map((doc) => this.toEntity(doc));
  }
}
