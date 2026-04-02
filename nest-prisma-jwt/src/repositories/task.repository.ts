import { Injectable } from "@nestjs/common";
import { Task } from "@prisma/client";

import { PrismaService } from "../prisma/prisma.service";

export type TaskStatus = "PENDING" | "IN_PROGRESS" | "DONE";

@Injectable()
export class TaskRepository {
  constructor(private readonly prisma: PrismaService) {}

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
        ...(status ? { status } : {})
      },
      orderBy: {
        createdAt: "desc"
      }
    });
  }
}
