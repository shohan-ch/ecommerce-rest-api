import {
  Body,
  Delete,
  Get,
  JsonController,
  Param,
  Post,
  Put,
  UploadedFile,
} from "routing-controllers";
import { Inject, Service } from "typedi";
import {
  CreateSubCategoryDto,
  UpdateSubCategoryDto,
} from "../Dtos/SubCategoryDto";
import { SubCategoryService } from "../Services/SubCategoryService";
import { fileUploadOptions } from "../Utils/upload/fileUploadOption";

@JsonController("/admin/sub-categories")
@Service()
export class SubCategoryController {
  constructor(@Inject() private SubCategoryService: SubCategoryService) {}

  @Get("/")
  getAll() {
    return this.SubCategoryService.getAll();
  }

  // @UseBefore(
  //   multer(
  //     fileUploadOptions({
  //       directoryPath: "videos/products",
  //       fileType: "image",
  //       maxFileSize: 2,
  //     }),
  //   ).fields([
  //     { name: "video", maxCount: 2 },
  //     { name: "video2", maxCount: 4 },
  //   ]),
  // )
  @Post("/")
  create(
    @UploadedFile("image", {
      options: fileUploadOptions({
        directoryPath: "images/categories",
        maxFileSize: 1,
        fileType: "image",
      }),
    })
    image: any,
    @Body()
    body: CreateSubCategoryDto,
  ) {
    return this.SubCategoryService.create(body, image);
  }

  @Put("/:id")
  update(
    @UploadedFile("image", {
      options: fileUploadOptions({
        directoryPath: "images/categories",
        maxFileSize: 1,
        fileType: "image",
      }),
    })
    image: any,
    @Param("id")
    id: number,
    @Body() body: UpdateSubCategoryDto,
  ) {
    console.log(body, "subcategory update");
    return this.SubCategoryService.update(id, body, image);
  }

  @Delete("/:id")
  delete(@Param("id") id: number) {
    return this.SubCategoryService.delete(id);
  }

  @Post("/status-change")
  statusChange(@Body() body: { ids: number[]; status: string }) {
    return this.SubCategoryService.statusChange(body);
  }
}
