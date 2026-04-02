import { Router } from "express";

import { TasksController } from "../controllers/tasks.controller";
import { createAuthMiddleware } from "../middleware/auth.middleware";
import { UserRepository } from "../repositories/user.repository";

export const createTasksRouter = (
  tasksController: TasksController,
  usersRepository: UserRepository
): Router => {
  const tasksRouter = Router();

  tasksRouter.use(createAuthMiddleware(usersRepository));
  tasksRouter.post("/", tasksController.create);
  tasksRouter.get("/", tasksController.listMine);

  return tasksRouter;
};
