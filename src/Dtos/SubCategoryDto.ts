import { IsNotEmpty, IsNumber, IsOptional, IsString } from "class-validator";
import { SubCategory } from "../Models/SubCategory";
import { IsExist } from "../Utils/decorators/IsExist";

export class CreateSubCategoryDto {
  @IsExist(SubCategory, "name", {
    message: "Name already exist",
  })
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsNumber()
  @IsNotEmpty()
  SubcategoryId: number;

  @IsOptional()
  @IsString()
  status: string;
}

export class UpdateSubCategoryDto extends CreateSubCategoryDto {
  @IsNotEmpty()
  // @IsPositive()
  // @IsNumber()
  id: number;
}
