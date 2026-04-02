import { Request, Response } from "express";

import { TasksService } from "../services/tasks.service";

export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  create = async (request: Request, response: Response) => {
    try {
      const task = await this.tasksService.createTask({
        title: String(request.body.title ?? ""),
        description: String(request.body.description ?? ""),
        status: typeof request.body.status === "string" ? request.body.status : undefined,
        userId: request.user!.id
      });

      response.status(201).json(task);
    } catch (error) {
      response.status(400).json({
        message: error instanceof Error ? error.message : "Unexpected error."
      });
    }
  };

  listMine = async (request: Request, response: Response) => {
    try {
      const tasks = await this.tasksService.listMyTasks({
        userId: request.user!.id,
        status: typeof request.query.status === "string" ? request.query.status : undefined
      });

      response.json(tasks);
    } catch (error) {
      response.status(400).json({
        message: error instanceof Error ? error.message : "Unexpected error."
      });
    }
  };
}
