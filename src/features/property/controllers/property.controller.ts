import { Request, Response } from 'express';
import { SuccessResponse } from '../../../core/ApiResponse';
import asyncHandler from '../../../helpers/asyncHandler';
import type { AuthenticatedRequest } from '../../../helpers/authorization';
import validator, { ValidationSource } from '../../../helpers/validator';
import {
  CreatePropertyDTO,
  PropertyListQueryDTO,
  UpdatePropertyDTO,
} from '../dtos/property.dto';
import { IPropertyService } from '../interfaces/i-property.service';
import { PropertyService } from '../services/property.service';
import { PropertyValidation } from '../validations/property.validation';

export class PropertyController {
  private service: IPropertyService;

  constructor() {
    this.service = new PropertyService();
  }

  listProperties = [
    validator(PropertyValidation.listQuery, ValidationSource.QUERY),
    asyncHandler(async (req: Request, res: Response) => {
      const filters = new PropertyListQueryDTO({
        location: req.query.location as string | undefined,
        bhk: req.query.bhk ? Number(req.query.bhk) : undefined,
        minPrice: req.query.minPrice
          ? Number(req.query.minPrice)
          : undefined,
        maxPrice: req.query.maxPrice
          ? Number(req.query.maxPrice)
          : undefined,
      });
      const result = await this.service.listProperties(filters);
      new SuccessResponse('Properties fetched successfully', result).send(res);
    }),
  ];

  getProperty = [
    validator(PropertyValidation.id, ValidationSource.PARAM),
    asyncHandler(async (req: Request, res: Response) => {
      const result = await this.service.getPropertyById(req.params.id);
      new SuccessResponse('Property fetched successfully', result).send(res);
    }),
  ];

  listMyProperties = [
    asyncHandler(async (req: Request, res: Response) => {
      const { userId } = req as AuthenticatedRequest;
      const result = await this.service.listAgentProperties(userId);
      new SuccessResponse('Your properties fetched successfully', result).send(
        res,
      );
    }),
  ];

  createProperty = [
    validator(PropertyValidation.create, ValidationSource.BODY),
    asyncHandler(async (req: Request, res: Response) => {
      const { userId } = req as AuthenticatedRequest;
      const data = new CreatePropertyDTO(req.body);
      const result = await this.service.createProperty(userId, data);
      new SuccessResponse('Property created successfully', result).send(res);
    }),
  ];

  updateProperty = [
    validator(PropertyValidation.id, ValidationSource.PARAM),
    validator(PropertyValidation.update, ValidationSource.BODY),
    asyncHandler(async (req: Request, res: Response) => {
      const { userId } = req as AuthenticatedRequest;
      const data = new UpdatePropertyDTO(req.body);
      const result = await this.service.updateProperty(
        userId,
        req.params.id,
        data,
      );
      new SuccessResponse('Property updated successfully', result).send(res);
    }),
  ];

  deleteProperty = [
    validator(PropertyValidation.id, ValidationSource.PARAM),
    asyncHandler(async (req: Request, res: Response) => {
      const { userId } = req as AuthenticatedRequest;
      await this.service.deleteProperty(userId, req.params.id);
      new SuccessResponse('Property deleted successfully', null).send(res);
    }),
  ];
}
