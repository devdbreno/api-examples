import { Router } from "express";

import { TasksController } from "../controllers/tasks.controller";
import { createAuthMiddleware } from "../middleware/auth.middleware";
import { UserRepository } from "../repositories/user.repository";

export const createTasksRouter = (
  tasksController: TasksController,
  userRepository: UserRepository
): Router => {
  const tasksRouter = Router();

  tasksRouter.use(createAuthMiddleware(userRepository));
  tasksRouter.post("/", tasksController.create);
  tasksRouter.get("/", tasksController.listMine);

  return tasksRouter;
};
