import { Injectable } from "@nestjs/common";

import { TaskRepository } from "../repositories/task.repository";
import { Task, TaskStatus } from "./task.entity";

@Injectable()
export class TasksService {
  constructor(private readonly taskRepository: TaskRepository) {}

  async createTask(data: {
    title: string;
    description: string;
    status: TaskStatus;
    userId: string;
  }) {
    return this.taskRepository.create(data);
  }

  listMyTasks(userId: string, status?: TaskStatus) {
    return this.taskRepository.listByUserId(userId, status);
  }

  serialize(task: Task) {
    return {
      id: task.id,
      title: task.title,
      description: task.description,
      status: task.status,
      userId: task.userId,
      createdAt: task.createdAt,
      updatedAt: task.updatedAt
    };
  }
}
