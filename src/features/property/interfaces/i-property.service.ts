import {
  CreatePropertyDTO,
  PropertyListQueryDTO,
  UpdatePropertyDTO,
} from '../dtos/property.dto';
import { Property } from '../entities/property.entity';

export interface IPropertyService {
  createProperty(agentId: string, data: CreatePropertyDTO): Promise<Property>;
  updateProperty(
    agentId: string,
    propertyId: string,
    data: UpdatePropertyDTO,
  ): Promise<Property>;
  deleteProperty(agentId: string, propertyId: string): Promise<boolean>;
  getPropertyById(propertyId: string): Promise<Property>;
  listProperties(filters: PropertyListQueryDTO): Promise<Property[]>;
  listAgentProperties(agentId: string): Promise<Property[]>;
}
