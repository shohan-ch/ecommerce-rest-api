import {
  Body,
  Delete,
  Get,
  JsonController,
  Param,
  Post,
  Put,
  UploadedFile,
  UploadedFiles,
} from "routing-controllers";
import { Inject, Service } from "typedi";
import { CreateBannerDto, UpdateBannerDto } from "../Dtos/BannerDto";
import { BannerService } from "../Services/BannerService";
import { fileUploadOptions } from "../Utils/upload/fileUploadOption";

@JsonController("/admin/products")
@Service()
export class ProductController {
  constructor(@Inject() private BannerService: BannerService) {}

  @Get("/")
  getAll() {
    return this.BannerService.getAll();
  }

  @Post("/")
  create(
    @UploadedFiles("images", {
      options: fileUploadOptions({
        directoryPath: "images/banners",
        maxFileSize: 1,
        fileType: "image",
      }),
    })
    images: any,
    // @UploadedFiles("images", {
    //   options: fileUploadOptions({
    //     directoryPath: "images/banners",
    //     maxFileSize: 1,
    //     fileType: "image",
    //   }),
    // })
    // videos: any,
    @Body()
    body: any,
  ) {
    console.log(body, "bdy");
    console.log(JSON.parse(body.variations), "variations");
    return "OK";
    // return this.BannerService.create(body, images);
  }

  @Put("/:id")
  update(
    @UploadedFile("image", {
      options: fileUploadOptions({
        directoryPath: "images/banners",
        maxFileSize: 1,
        fileType: "image",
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
