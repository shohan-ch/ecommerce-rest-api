import {
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsPositive,
  IsString,
} from "class-validator";
import { IsExist } from "../Utils/decorators/IsExist";
import { Piece } from "../Models/Piece";

export class CreatePieceDto {
  @IsExist(Piece, "name", {
    message: "Name already exist",
  })
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsOptional()
  @IsNumber()
  status: number;
}

export class UpdatePieceDto extends CreatePieceDto {
  @IsNotEmpty()
  @IsPositive()
  @IsNumber()
  id: number;
}
