import cors from "cors";
import express from "express";

import { AuthController } from "./controllers/auth.controller";
import { HealthController } from "./controllers/health.controller";
import { TasksController } from "./controllers/tasks.controller";
import { UsersController } from "./controllers/users.controller";
import { prisma } from "./lib/prisma";
import { createAuthMiddleware } from "./middleware/auth.middleware";
import { TaskRepository } from "./repositories/task.repository";
import { UserRepository } from "./repositories/user.repository";
import { createAuthRouter } from "./routes/auth.routes";
import { createTasksRouter } from "./routes/tasks.routes";
import { createUsersRouter } from "./routes/users.routes";
import { AuthService } from "./services/auth.service";
import { TasksService } from "./services/tasks.service";
import { UsersService } from "./services/users.service";

export const createApp = () => {
  const userRepository = new UserRepository(prisma);
  const taskRepository = new TaskRepository(prisma);

  const authService = new AuthService(userRepository);
  const usersService = new UsersService(userRepository);
  const tasksService = new TasksService(taskRepository);

  const authController = new AuthController(authService);
  const usersController = new UsersController(usersService);
  const tasksController = new TasksController(tasksService);
  const healthController = new HealthController();

  const authMiddleware = createAuthMiddleware(userRepository);

  const app = express();

  app.use(cors());
  app.use(express.json());

  app.get("/health", healthController.check);
  app.use("/auth", createAuthRouter(authController));
  app.use("/users", createUsersRouter(usersController, userRepository));
  app.use("/tasks", createTasksRouter(tasksController, userRepository));

  app.get("/auth/me", authMiddleware, authController.me);

  return app;
};
