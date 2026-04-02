import { Injectable } from "@nestjs/common";

import { TaskRepository, TaskStatus } from "../repositories/task.repository";

@Injectable()
export class TasksService {
  constructor(private readonly taskRepository: TaskRepository) {}

  createTask(data: {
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

  serialize(task: {
    id: string;
    title: string;
    description: string;
    status: string;
    userId: string;
    createdAt: Date;
    updatedAt: Date;
  }) {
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
