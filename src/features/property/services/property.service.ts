import { ForbiddenError, NotFoundError } from '../../../core/ApiError';
import {
  CreatePropertyDTO,
  PropertyListQueryDTO,
  UpdatePropertyDTO,
} from '../dtos/property.dto';
import { Property } from '../entities/property.entity';
import { IPropertyRepository } from '../interfaces/i-property.repository';
import { IPropertyService } from '../interfaces/i-property.service';
import { PropertyRepository } from '../repositories/property.repository';

export class PropertyService implements IPropertyService {
  private repository: IPropertyRepository;

  constructor() {
    this.repository = new PropertyRepository();
  }

  async createProperty(
    agentId: string,
    data: CreatePropertyDTO,
  ): Promise<Property> {
    data.validate();
    return this.repository.create({
      agent_id: agentId,
      title: data.title,
      description: data.description,
      location: data.location,
      bhk: data.bhk,
      price: data.price,
    });
  }

  async updateProperty(
    agentId: string,
    propertyId: string,
    data: UpdatePropertyDTO,
  ): Promise<Property> {
    data.validate();
    const property = await this.repository.findById(propertyId);
    if (!property) {
      throw new NotFoundError('Property not found');
    }
    if (property.agent_id !== agentId) {
      throw new ForbiddenError('You can only edit your own listings');
    }
    const updated = await this.repository.update(propertyId, data);
    if (!updated) {
      throw new NotFoundError('Property not found');
    }
    return updated;
  }

  async deleteProperty(agentId: string, propertyId: string): Promise<boolean> {
    const property = await this.repository.findById(propertyId);
    if (!property) {
      throw new NotFoundError('Property not found');
    }
    if (property.agent_id !== agentId) {
      throw new ForbiddenError('You can only delete your own listings');
    }
    return this.repository.delete(propertyId);
  }

  async getPropertyById(propertyId: string): Promise<Property> {
    const property = await this.repository.findById(propertyId);
    if (!property) {
      throw new NotFoundError('Property not found');
    }
    return property;
  }

  async listProperties(filters: PropertyListQueryDTO): Promise<Property[]> {
    return this.repository.findAll(filters);
  }

  async listAgentProperties(agentId: string): Promise<Property[]> {
    return this.repository.findByAgent(agentId);
  }
}
