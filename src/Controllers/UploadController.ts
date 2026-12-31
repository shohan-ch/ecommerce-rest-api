import {
  Body,
  Get,
  JsonController,
  Post,
  UploadedFiles,
} from "routing-controllers";
import { Service } from "typedi";
import { fileUploadOptions } from "../Utils/upload/fileUploadOption";
import { existsSync, unlinkSync } from "node:fs";
import path from "node:path";
import { unlink } from "fs/promises";
import deleteOversizedFiles from "../helpers/deleteOversizedFiles";

@JsonController("/admin/upload-files")
@Service()
export class UploadController {
  @Post("/products")
  async uploadAttachments(
    @UploadedFiles("files", {
      options: fileUploadOptions({
        directoryPath: "images/products",
      }),
    })
    files: Express.Multer.File[],

    @Body() body: { deletedFiles?: string },
  ) {
    const { deletedFiles } = body;
    let filesToDelete = deletedFiles ? JSON.parse(deletedFiles) : [];
    if (filesToDelete.length > 0) {
      filesToDelete.forEach(async (d: string) => {
        let isExist = existsSync(path.join(__dirname, "../../public", d));
        if (isExist) {
          await unlink(path.join(__dirname, "../../public", d));
        }
      });
    }

    let isValid = await deleteOversizedFiles(files);
    if (isValid) {
      let paths = files.flatMap((f) => {
        return f.path.split("public")[1];
      });

      return paths;
    }
  }

  @Post("/delete")
  async deleteAttachment(@Body() body: { filePath: string }) {
    const { filePath } = body;
    let isExist = existsSync(path.join(__dirname, "../../public", filePath));
    if (isExist) {
      await unlink(path.join(__dirname, "../../public", filePath));
      return true;
    }
    return false;
  }
}
