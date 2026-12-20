import { IsNotEmpty, IsNumber, IsOptional, IsString } from "class-validator";
import { Category } from "../Models/Category";
import { IsExist } from "../Utils/decorators/IsExist";
import { Type } from "class-transformer";

export class CreateCategoryDto {
  @IsExist(Category, "name", {
    message: "Name already exist",
  })
  @IsString()
  @IsNotEmpty()
  name: string;

  @Type(() => Number)
  @IsOptional()
  @IsNumber()
  status: number;
}

export class UpdateCategoryDto extends CreateCategoryDto {
  @IsNotEmpty()
  // @IsPositive()
  // @IsNumber()
  id: number;
}
