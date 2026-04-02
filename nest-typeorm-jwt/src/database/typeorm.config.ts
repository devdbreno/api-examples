import "dotenv/config";
import "reflect-metadata";
import { DataSource } from "typeorm";

import { Task } from "../tasks/task.entity";
import { User } from "../users/user.entity";

export default new DataSource({
  type: "postgres",
  url: process.env.DATABASE_URL,
  entities: [User, Task],
  migrations: [__dirname + "/migrations/*.{ts,js}"],
  synchronize: false
});
