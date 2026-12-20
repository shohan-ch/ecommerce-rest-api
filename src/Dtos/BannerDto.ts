import { IsNotEmpty, IsNumber, IsOptional, IsString } from "class-validator";
import { Banner } from "../Models/Banner";
import { IsExist } from "../Utils/decorators/IsExist";

export class CreateBannerDto {
  @IsExist(Banner, "title", {
    message: "Title already exist",
  })
  @IsString()
  @IsNotEmpty()
  title: string;

  @IsString()
  @IsNotEmpty()
  link: string;

  @IsOptional()
  @IsNumber()
  status: number;
}

export class UpdateBannerDto extends CreateBannerDto {
  @IsNotEmpty()
  id: number;
}
