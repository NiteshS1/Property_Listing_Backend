import { Property } from '../entities/property.entity';
import { PropertyListQueryDTO } from '../dtos/property.dto';

export interface IPropertyRepository {
  create(data: Partial<Property>): Promise<Property>;
  findById(id: string): Promise<Property | null>;
  findByAgent(agentId: string): Promise<Property[]>;
  findAll(filters: PropertyListQueryDTO): Promise<Property[]>;
  update(id: string, data: Partial<Property>): Promise<Property | null>;
  delete(id: string): Promise<boolean>;
}
