import { Request, Response } from "express";

import { UsersService } from "../services/users.service";

export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  list = async (_request: Request, response: Response) => {
    response.json(await this.usersService.listUsers());
  };

  getById = async (request: Request, response: Response) => {
    try {
      response.json(await this.usersService.getUserById(String(request.params.id)));
    } catch (error) {
      response.status(404).json({
        message: error instanceof Error ? error.message : "Unexpected error."
      });
    }
  };
}
