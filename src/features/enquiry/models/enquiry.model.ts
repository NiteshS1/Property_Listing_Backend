import mongoose, { Document, Schema } from 'mongoose';
import { Enquiry } from '../entities/enquiry.entity';

export interface IEnquiryDocument
  extends Omit<Enquiry, 'toJSON' | 'toObject' | 'id' | 'property_id'>,
    Document {
  _id: mongoose.Types.ObjectId;
  property_id: mongoose.Types.ObjectId;
}

const EnquirySchema = new Schema<IEnquiryDocument>(
  {
    property_id: {
      type: Schema.Types.ObjectId,
      ref: 'Property',
      required: true,
      index: true,
    },
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
    },
    phone: {
      type: String,
      required: true,
    },
    message: {
      type: String,
      required: true,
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

export const EnquiryModel = mongoose.model<IEnquiryDocument>(
  'Enquiry',
  EnquirySchema,
);
