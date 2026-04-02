import { Module } from "@nestjs/common";

import { TaskRepository } from "../repositories/task.repository";
import { TasksController } from "./tasks.controller";
import { TasksService } from "./tasks.service";

@Module({
  providers: [TasksService, TaskRepository],
  controllers: [TasksController],
  exports: [TasksService]
})
export class TasksModule {}
