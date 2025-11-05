import { Request, Response } from "express";
import CreateUserUseCase from "../../application/usecases/CreateUserUseCase";
import { UserRepository } from "../../infrastructure/repositories/UserRepository";

const userRepository = new UserRepository();
const createUserUseCase = new CreateUserUseCase(userRepository);

export class UserController {
  static async create(req: Request, res: Response) {
    try {
      const user = await createUserUseCase.execute(req.body);
      res.status(201).json(user);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  }

  static async getAll(req: Request, res: Response) {
    const users = await userRepository.findAll();
    res.json(users);
  }

  static async findByEmail(req: Request, res: Response) {
    try {
      const email  = req.params.email;
      if (!email) {
        return res.status(400).json({ message: "Email is required" });
      }
      const user = await userRepository.findByEmail(email);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      res.status(201).json(user);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  }
}
