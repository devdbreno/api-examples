import "reflect-metadata";
import { DataSource } from "typeorm";

import { config } from "./config";
import { Task } from "./entities/Task";
import { User } from "./entities/User";

export const appDataSource = new DataSource({
  type: "postgres",
  url: config.databaseUrl,
  entities: [User, Task],
  migrations: [__dirname + "/migrations/*.{ts,js}"],
  synchronize: false
});
