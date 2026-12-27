import { JsonController, Post, UploadedFiles } from "routing-controllers";
import { Service } from "typedi";
import { fileUploadOptions } from "../Utils/upload/fileUploadOption";

@JsonController("/admin/upload-files")
@Service()
export class UploadController {
  @Post("/products")
  uploadAttachments(
    @UploadedFiles("files", {
      options: fileUploadOptions({
        directoryPath: "images/products",
      }),
    })
    files: Express.Multer.File[],
  ) {
    let paths = files.flatMap((f) => {
      return f.path.split("public")[1];
    });
    return paths;
  }
}
