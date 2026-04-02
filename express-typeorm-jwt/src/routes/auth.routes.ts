import { Router } from "express";

import { AuthController } from "../controllers/auth.controller";

export const createAuthRouter = (authController: AuthController): Router => {
  const authRouter = Router();

  authRouter.post("/register", authController.register);
  authRouter.post("/login", authController.login);

  return authRouter;
};
