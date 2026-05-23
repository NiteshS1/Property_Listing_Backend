import { PropertyListQueryDTO } from '../dtos/property.dto';
import { Property } from '../entities/property.entity';
import { IPropertyRepository } from '../interfaces/i-property.repository';
import { PropertyMapper } from '../mappers/property.mapper';
import { PropertyModel } from '../models/property.model';

export class PropertyRepository implements IPropertyRepository {
  async create(data: Partial<Property>): Promise<Property> {
    const modelData = PropertyMapper.toModel(data);
    const created = await PropertyModel.create(modelData);
    return PropertyMapper.toEntity(created);
  }

  async findById(id: string): Promise<Property | null> {
    const doc = await PropertyModel.findById(id);
    return doc ? PropertyMapper.toEntity(doc) : null;
  }

  async findByAgent(agentId: string): Promise<Property[]> {
    const docs = await PropertyModel.find({ agent_id: agentId }).sort({
      createdAt: -1,
    });
    return PropertyMapper.toEntities(docs);
  }

  async findAll(filters: PropertyListQueryDTO): Promise<Property[]> {
    const query: Record<string, unknown> = {};

    if (filters.location) {
      query.location = { $regex: filters.location, $options: 'i' };
    }
    if (filters.bhk != null) {
      query.bhk = filters.bhk;
    }
    if (filters.minPrice != null || filters.maxPrice != null) {
      query.price = {};
      if (filters.minPrice != null) {
        (query.price as Record<string, number>).$gte = filters.minPrice;
      }
      if (filters.maxPrice != null) {
        (query.price as Record<string, number>).$lte = filters.maxPrice;
      }
    }

    const docs = await PropertyModel.find(query).sort({ createdAt: -1 });
    return PropertyMapper.toEntities(docs);
  }

  async update(
    id: string,
    data: Partial<Property>,
  ): Promise<Property | null> {
    const modelData = PropertyMapper.toModel(data);
    const updated = await PropertyModel.findByIdAndUpdate(id, modelData, {
      new: true,
    });
    return updated ? PropertyMapper.toEntity(updated) : null;
  }

  async delete(id: string): Promise<boolean> {
    const result = await PropertyModel.findByIdAndDelete(id);
    return !!result;
  }
}
