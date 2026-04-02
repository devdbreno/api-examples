import { Body, Controller, Get, Post, Query, UseGuards } from "@nestjs/common";

import { CurrentUser } from "../auth/current-user.decorator";
import { JwtAuthGuard } from "../auth/jwt-auth.guard";
import { CreateTaskDto } from "./dto/create-task.dto";
import { ListTasksQueryDto } from "./dto/list-tasks-query.dto";
import { TasksService } from "./tasks.service";

@Controller("tasks")
@UseGuards(JwtAuthGuard)
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Post()
  async createTask(
    @Body() dto: CreateTaskDto,
    @CurrentUser() user: { sub: string }
  ) {
    const task = await this.tasksService.createTask({
      title: dto.title.trim(),
      description: dto.description.trim(),
      status: dto.status ?? "PENDING",
      userId: user.sub
    });

    return this.tasksService.serialize(task);
  }

  @Get()
  async listTasks(
    @Query() query: ListTasksQueryDto,
    @CurrentUser() user: { sub: string }
  ) {
    const tasks = await this.tasksService.listMyTasks(user.sub, query.status);

    return tasks.map((task) => this.tasksService.serialize(task));
  }
}
