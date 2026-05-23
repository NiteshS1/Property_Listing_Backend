import mongoose, { Document, Schema } from 'mongoose';
import { Property } from '../entities/property.entity';

export interface IPropertyDocument
  extends Omit<Property, 'toJSON' | 'toObject' | 'id' | 'agent_id'>,
    Document {
  _id: mongoose.Types.ObjectId;
  agent_id: mongoose.Types.ObjectId;
}

const PropertySchema = new Schema<IPropertyDocument>(
  {
    agent_id: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    location: {
      type: String,
      required: true,
      index: true,
    },
    bhk: {
      type: Number,
      required: true,
      index: true,
    },
    price: {
      type: Number,
      required: true,
      index: true,
    },
  },
  {
    timestamps: true,
    toJSON: {
      transform: (_, ret: any) => {
        ret.id = ret._id;
        delete ret._id;
        delete ret.__v;
        return ret;
      },
    },
  },
);

export const PropertyModel = mongoose.model<IPropertyDocument>(
  'Property',
  PropertySchema,
);
