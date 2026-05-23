import Joi from 'joi';
import { JoiAuthBearer, JoiObjectId } from '../../../helpers/validator';

export class PropertyValidation {
  static id = Joi.object({
    id: JoiObjectId().required(),
  });

  static auth = Joi.object({
    authorization: JoiAuthBearer().required(),
  });

  static listQuery = Joi.object({
    location: Joi.string().optional(),
    bhk: Joi.number().integer().min(1).optional(),
    minPrice: Joi.number().min(0).optional(),
    maxPrice: Joi.number().min(0).optional(),
  });

  static create = Joi.object({
    title: Joi.string().required(),
    description: Joi.string().required(),
    location: Joi.string().required(),
    bhk: Joi.number().integer().min(1).required(),
    price: Joi.number().min(0).required(),
  });

  static update = Joi.object({
    title: Joi.string().optional(),
    description: Joi.string().optional(),
    location: Joi.string().optional(),
    bhk: Joi.number().integer().min(1).optional(),
    price: Joi.number().min(0).optional(),
  }).min(1);
}
