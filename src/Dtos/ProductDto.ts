import { Type } from "class-transformer";
import { IsNotEmpty, IsNumber, IsOptional, IsString } from "class-validator";
import { Product } from "../Models/Product";
import { IsExist } from "../Utils/decorators/IsExist";

export class CreateProductDto {
  @IsExist(Product, "name", {
    message: "Name already exist",
  })
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsNotEmpty()
  @IsString()
  description: string;

  @Type(() => Number)
  @IsOptional()
  @IsNumber()
  variationId?: number;

  @Type(() => Number)
  @IsOptional()
  @IsNumber()
  categoryId?: number;

  @Type(() => Number)
  @IsOptional()
  @IsNumber()
  subCategoryId?: number;

  @Type(() => Number)
  @IsOptional()
  @IsNumber()
  price?: number;

  @IsOptional()
  @IsString()
  images?: string;

  @IsOptional()
  @IsString()
  videos?: string;

  @Type(() => Number)
  @IsOptional()
  @IsNumber()
  quantity?: number;

  @IsOptional()
  @IsString()
  variations?: string;
}

export class UpdateProductDto extends CreateProductDto {
  @IsNotEmpty()
  id: number;
}
