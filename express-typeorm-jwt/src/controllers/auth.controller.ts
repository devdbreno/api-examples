import { Request, Response } from "express";

import { AuthService } from "../services/auth.service";
import { serializeUser } from "../utils/serializers";

export class AuthController {
  constructor(private readonly authService: AuthService) {}

  register = async (request: Request, response: Response) => {
    try {
      const result = await this.authService.register(request.body);
      response.status(201).json(result);
    } catch (error) {
      response.status(400).json({
        message: error instanceof Error ? error.message : "Unexpected error."
      });
    }
  };

  login = async (request: Request, response: Response) => {
    try {
      const result = await this.authService.login(request.body);
      response.json(result);
    } catch (error) {
      response.status(401).json({
        message: error instanceof Error ? error.message : "Unexpected error."
      });
    }
  };

  me = async (request: Request, response: Response) => {
    response.json(serializeUser(request.user!));
  };
}
