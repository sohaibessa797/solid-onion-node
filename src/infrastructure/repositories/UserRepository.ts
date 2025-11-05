import IUserRepository from "../../domain/repositories/IUserRepository";
import User from "../../domain/entities/User";
import { UserModel } from "../database/models/UserModel";

export class UserRepository implements IUserRepository {
  async create(user: User): Promise<User> {
    const created = await UserModel.create(user);
    return created.toObject();
  }

  async findByEmail(email: string): Promise<User | null> {
    const found = await UserModel.findOne({ email });
    return found ? found.toObject() : null;
  }

  async findAll(): Promise<User[]> {
    const users = await UserModel.find();
    return users.map(u => u.toObject());
  }
}
