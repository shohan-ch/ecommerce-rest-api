import {
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsPositive,
  IsString,
} from "class-validator";
import { IsExist } from "../Utils/decorators/IsExist";
import { Variation } from "../Models/Variation";

export class CreateVariationDto {
  @IsExist(Variation, "name", {
    message: "Name already exist",
  })
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsOptional()
  @IsNumber()
  status: number;
}

export class UpdateVariationDto extends CreateVariationDto {
  @IsNotEmpty()
  @IsPositive()
  @IsNumber()
  id: number;
}
