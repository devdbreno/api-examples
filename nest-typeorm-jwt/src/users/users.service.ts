import { Injectable, NotFoundException } from "@nestjs/common";

import { UserRepository } from "../repositories/user.repository";

@Injectable()
export class UsersService {
  constructor(private readonly userRepository: UserRepository) {}

  async findByEmail(email: string) {
    return this.userRepository.findByEmail(email);
  }

  async findById(id: string) {
    const user = await this.userRepository.findById(id);

    if (!user) {
      throw new NotFoundException("User not found.");
    }

    return user;
  }

  async listAll() {
    return this.userRepository.listAll();
  }

  async createUser(data: { name: string; email: string; passwordHash: string }) {
    return this.userRepository.create(data);
  }

  serialize(user: { id: string; name: string; email: string; createdAt: Date; updatedAt: Date }) {
    return {
      id: user.id,
      name: user.name,
      email: user.email,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt
    };
  }
}
