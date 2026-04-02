import { Router } from "express";

import { UsersController } from "../controllers/users.controller";
import { createAuthMiddleware } from "../middleware/auth.middleware";
import { UserRepository } from "../repositories/user.repository";

export const createUsersRouter = (
  usersController: UsersController,
  usersRepository: UserRepository
): Router => {
  const usersRouter = Router();

  usersRouter.use(createAuthMiddleware(usersRepository));
  usersRouter.get("/", usersController.list);
  usersRouter.get("/:id", usersController.getById);

  return usersRouter;
};
