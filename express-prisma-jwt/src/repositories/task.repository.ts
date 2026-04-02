import { PrismaClient, Task } from "@prisma/client";

export type TaskStatus = "PENDING" | "IN_PROGRESS" | "DONE";

export class TaskRepository {
  constructor(private readonly prisma: PrismaClient) {}

  create(data: {
    title: string;
    description: string;
    status: TaskStatus;
    userId: string;
  }): Promise<Task> {
    return this.prisma.task.create({ data });
  }

  listByUserId(userId: string, status?: TaskStatus): Promise<Task[]> {
    return this.prisma.task.findMany({
      where: {
        userId,
        ...(status ? { status } : {}),
      },
      orderBy: {
        createdAt: "desc",
      },
    });
  }
}
