import { BadRequestError } from '../../../core/ApiError';
import { Property } from '../entities/property.entity';

export class CreatePropertyDTO implements Partial<Property> {
  title!: string;
  description!: string;
  location!: string;
  bhk!: number;
  price!: number;

  constructor(data: Partial<CreatePropertyDTO>) {
    Object.assign(this, data);
  }

  validate() {
    if (!this.title?.trim()) {
      throw new BadRequestError('Title is required');
    }
    if (!this.description?.trim()) {
      throw new BadRequestError('Description is required');
    }
    if (!this.location?.trim()) {
      throw new BadRequestError('Location is required');
    }
    if (this.bhk == null || this.bhk < 1) {
      throw new BadRequestError('BHK must be at least 1');
    }
    if (this.price == null || this.price < 0) {
      throw new BadRequestError('Price must be a positive number');
    }
  }
}

export class UpdatePropertyDTO implements Partial<Property> {
  title?: string;
  description?: string;
  location?: string;
  bhk?: number;
  price?: number;

  constructor(data: Partial<UpdatePropertyDTO>) {
    Object.assign(this, data);
  }

  validate() {
    if (
      this.title === undefined &&
      this.description === undefined &&
      this.location === undefined &&
      this.bhk === undefined &&
      this.price === undefined
    ) {
      throw new BadRequestError('At least one field is required to update');
    }
    if (this.bhk !== undefined && this.bhk < 1) {
      throw new BadRequestError('BHK must be at least 1');
    }
    if (this.price !== undefined && this.price < 0) {
      throw new BadRequestError('Price must be a positive number');
    }
  }
}

export class PropertyListQueryDTO {
  location?: string;
  bhk?: number;
  minPrice?: number;
  maxPrice?: number;

  constructor(data: Partial<PropertyListQueryDTO>) {
    Object.assign(this, data);
  }
}
