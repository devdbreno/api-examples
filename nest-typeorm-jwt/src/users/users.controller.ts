import { Controller, Get, Param, UseGuards } from "@nestjs/common";

import { JwtAuthGuard } from "../auth/jwt-auth.guard";
import { UsersService } from "./users.service";

@Controller("users")
@UseGuards(JwtAuthGuard)
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  async listUsers() {
    const users = await this.usersService.listAll();
    return users.map((user) => this.usersService.serialize(user));
  }

  @Get(":id")
  async getUser(@Param("id") id: string) {
    const user = await this.usersService.findById(id);
    return this.usersService.serialize(user);
  }
}
