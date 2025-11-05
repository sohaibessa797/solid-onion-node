import IUserRepository from "../../domain/repositories/IUserRepository";
import CreateUserDTO from "../dtos/CreateUserDTO";
import User from "../../domain/entities/User";

class CreateUserUseCase {
  constructor(private readonly userRepository: IUserRepository) {}

  async execute(data: CreateUserDTO): Promise<User> {
    const user: User = {
      ...data,
      createdAt: new Date(),
    };
    return this.userRepository.create(user);
  }
}

export default CreateUserUseCase;