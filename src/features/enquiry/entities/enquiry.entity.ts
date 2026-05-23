export class Enquiry {
  id!: string;
  property_id!: string;
  name!: string;
  email!: string;
  phone!: string;
  message!: string;
  createdAt!: Date;
  updatedAt!: Date;

  constructor(data: Partial<Enquiry>) {
    Object.assign(this, data);
  }

  toJSON() {
    return {
      id: this.id,
      property_id: this.property_id,
      name: this.name,
      email: this.email,
      phone: this.phone,
      message: this.message,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt,
    };
  }
}
