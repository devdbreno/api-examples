import { Repository } from "typeorm";

import { User } from "../entities/User";

export class UserRepository {
  constructor(private readonly repository: Repository<User>) {}

  findById(id: string): Promise<User | null> {
    return this.repository.findOne({ where: { id } });
  }

  findByEmail(email: string): Promise<User | null> {
    return this.repository.findOne({ where: { email } });
  }

  listAll(): Promise<User[]> {
    return this.repository.find({
      order: {
        createdAt: "DESC"
      }
    });
  }

  create(data: { name: string; email: string; passwordHash: string }): Promise<User> {
    const user = this.repository.create(data);
    return this.repository.save(user);
  }
}
