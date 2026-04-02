import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";

import { User } from "../users/user.entity";

@Injectable()
export class UserRepository {
  constructor(
    @InjectRepository(User)
    private readonly repository: Repository<User>
  ) {}

  findByEmail(email: string): Promise<User | null> {
    return this.repository.findOne({ where: { email } });
  }

  findById(id: string): Promise<User | null> {
    return this.repository.findOne({ where: { id } });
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
