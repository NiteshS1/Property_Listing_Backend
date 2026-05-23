import { UserRole } from '../constants/user-role';

export class User {
  id!: string;
  first_name!: string;
  last_name!: string;
  email!: string;
  password!: string;
  role!: UserRole;
  createdAt!: Date;
  updatedAt!: Date;

  constructor(data: Partial<User>) {
    Object.assign(this, data);
  }

  toJSON() {
    const { password, ...userWithoutPassword } = this;
    return userWithoutPassword;
  }
}
