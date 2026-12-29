import { Body, JsonController, Post, UploadedFiles } from "routing-controllers";
import { Service } from "typedi";
import { fileUploadOptions } from "../Utils/upload/fileUploadOption";
import { existsSync, unlinkSync } from "node:fs";
import path from "node:path";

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

    @Body() body: { deletedFiles: string },
  ) {
    const { deletedFiles } = body;
    let filesToDelete = deletedFiles ? JSON.parse(deletedFiles) : [];
    if (filesToDelete.length > 0) {
      filesToDelete.forEach((d) => {
        let isExist = existsSync(path.join(__dirname, "../../public", d));
        if (isExist) {
          unlinkSync(path.join(__dirname, "../../public", d));
        }
      });
    }
    let paths = files.flatMap((f) => {
      return f.path.split("public")[1];
    });

    return paths;
  }

  @Post("/delete")
  deleteAttachment(@Body() body: { filePath: string }) {
    const { filePath } = body;
    let isExist = existsSync(path.join(__dirname, "../../public", filePath));
    if (isExist) {
      unlinkSync(path.join(__dirname, "../../public", filePath));
      return true;
    }
    return false;
  }
}
