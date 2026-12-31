import {
  Body,
  Delete,
  Get,
  JsonController,
  Param,
  Post,
  Put,
  Req,
  UploadedFile,
  UploadedFiles,
  UseBefore,
} from "routing-controllers";
import { Inject, Service } from "typedi";
import { CreateBannerDto, UpdateBannerDto } from "../Dtos/BannerDto";
import { BannerService } from "../Services/BannerService";
import { fileUploadOptions } from "../Utils/upload/fileUploadOption";
import multer from "multer";
import { Request } from "express";

@JsonController("/admin/products")
@Service()
export class ProductController {
  constructor(@Inject() private BannerService: BannerService) {}

  @Get("/")
  getAll() {
    return this.BannerService.getAll();
  }

  @Post("/")
  @UseBefore(
    multer(
      fileUploadOptions({
        directoryPath: "images/products",
      }),
    ).fields([
      { name: "images", maxCount: 5 },
      { name: "videos", maxCount: 5 },
    ]),
  )
  create(
    @Body()
    body: any,
    @Req() req: Request,
  ) {
    console.log("BODY:", body);

    console.log(req.files, "FILE");
    // console.log("IMAGES:", images ?? []);
    // console.log("VIDEOS:", videos ?? []);
    // console.log(
    //   body.variations ? JSON.parse(body.variations) : [],
    //   "variations",
    // );
    return "OK";
  }

  @Put("/:id")
  update(
    @UploadedFile("image", {
      options: fileUploadOptions({
        directoryPath: "images/banners",
        maxFileSize: 1,
      }),
    })
    image: any,
    @Param("id")
    id: number,
    @Body() body: UpdateBannerDto,
  ) {
    return this.BannerService.update(id, body, image);
  }

  @Delete("/:id")
  delete(@Param("id") id: number) {
    return this.BannerService.delete(id);
  }

  @Post("/status-change")
  statusChange(@Body() body: { ids: number[]; status: number }) {
    return this.BannerService.statusChange(body);
  }
}
