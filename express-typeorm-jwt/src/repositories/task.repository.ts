import { Repository } from "typeorm";

import { Task, TaskStatus } from "../entities/Task";

export class TaskRepository {
  constructor(private readonly repository: Repository<Task>) {}

  create(data: {
    title: string;
    description: string;
    status: TaskStatus;
    userId: string;
  }): Promise<Task> {
    const task = this.repository.create(data);
    return this.repository.save(task);
  }

  listByUserId(userId: string, status?: TaskStatus): Promise<Task[]> {
    return this.repository.find({
      where: {
        userId,
        ...(status ? { status } : {})
      },
      order: {
        createdAt: "DESC"
      }
    });
  }
}
