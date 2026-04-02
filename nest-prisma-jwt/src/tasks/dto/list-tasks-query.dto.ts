import { IsIn, IsOptional } from "class-validator";

export class ListTasksQueryDto {
  @IsOptional()
  @IsIn(["PENDING", "IN_PROGRESS", "DONE"])
  status?: "PENDING" | "IN_PROGRESS" | "DONE";
}
