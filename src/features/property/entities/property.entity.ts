export class Property {
  id!: string;
  agent_id!: string;
  title!: string;
  description!: string;
  location!: string;
  bhk!: number;
  price!: number;
  createdAt!: Date;
  updatedAt!: Date;

  constructor(data: Partial<Property>) {
    Object.assign(this, data);
  }

  toJSON() {
    return {
      id: this.id,
      agent_id: this.agent_id,
      title: this.title,
      description: this.description,
      location: this.location,
      bhk: this.bhk,
      price: this.price,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt,
    };
  }
}
