import {
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsPositive,
  IsString,
} from "class-validator";
import { IsExist } from "../Utils/decorators/IsExist";
import { Weight } from "../Models/Weight";

export class CreateWeightDto {
  @IsExist(Weight, "name", {
    message: "Name already exist",
  })
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsOptional()
  @IsNumber()
  status: number;
}

export class UpdateWeightDto extends CreateWeightDto {
  @IsNotEmpty()
  @IsPositive()
  @IsNumber()
  id: number;
}
