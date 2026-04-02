import { IsIn, IsOptional, IsString, MinLength } from "class-validator";

export class CreateTaskDto {
  @IsString()
  @MinLength(2)
  title: string;

  @IsString()
  @MinLength(2)
  description: string;

  @IsOptional()
  @IsIn(["PENDING", "IN_PROGRESS", "DONE"])
  status?: "PENDING" | "IN_PROGRESS" | "DONE";
}
