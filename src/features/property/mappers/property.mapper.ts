import { Property } from '../entities/property.entity';
import { IPropertyDocument } from '../models/property.model';

export class PropertyMapper {
  static toEntity(doc: IPropertyDocument): Property {
    return new Property({
      id: doc._id.toString(),
      agent_id: doc.agent_id.toString(),
      title: doc.title,
      description: doc.description,
      location: doc.location,
      bhk: doc.bhk,
      price: doc.price,
      createdAt: doc.createdAt,
      updatedAt: doc.updatedAt,
    });
  }

  static toModel(entity: Partial<Property>): Partial<IPropertyDocument> {
    const model: Record<string, unknown> = { ...entity };
    if (entity.id) {
      model._id = entity.id;
      delete model.id;
    }
    return model;
  }

  static toEntities(docs: IPropertyDocument[]): Property[] {
    return docs.map((doc) => this.toEntity(doc));
  }
}
