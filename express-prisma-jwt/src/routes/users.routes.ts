import { Router } from "express";

import { UsersController } from "../controllers/users.controller";
import { createAuthMiddleware } from "../middleware/auth.middleware";
import { UserRepository } from "../repositories/user.repository";

export const createUsersRouter = (
  usersController: UsersController,
  userRepository: UserRepository
): Router => {
  const usersRouter = Router();

  usersRouter.use(createAuthMiddleware(userRepository));
  usersRouter.get("/", usersController.list);
  usersRouter.get("/:id", usersController.getById);

  return usersRouter;
};
