import { TaskStatus } from "../repositories/task.repository";
import { TaskRepository } from "../repositories/task.repository";
import { serializeTask } from "../utils/serializers";

const validStatuses: TaskStatus[] = ["PENDING", "IN_PROGRESS", "DONE"];

export class TasksService {
  constructor(private readonly taskRepository: TaskRepository) {}

  async createTask(input: {
    title: string;
    description: string;
    status?: string;
    userId: string;
  }) {
    const title = input.title.trim();
    const description = input.description.trim();
    const status = String(input.status ?? "PENDING")
      .trim()
      .toUpperCase() as TaskStatus;

    if (!title || !description) {
      throw new Error("Title and description are required.");
    }

    if (!validStatuses.includes(status)) {
      throw new Error("Invalid task status.");
    }

    const task = await this.taskRepository.create({
      title,
      description,
      status,
      userId: input.userId,
    });

    return serializeTask(task);
  }

  async listMyTasks(input: { userId: string; status?: string }) {
    const status = input.status?.trim().toUpperCase() as TaskStatus | undefined;

    if (status && !validStatuses.includes(status)) {
      throw new Error("Invalid task status.");
    }

    const tasks = await this.taskRepository.listByUserId(input.userId, status);
    return tasks.map(serializeTask);
  }
}
