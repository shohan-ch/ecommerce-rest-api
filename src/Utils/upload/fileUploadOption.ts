import multer, { MulterError, Options } from "multer";
import { existsSync, mkdirSync } from "node:fs";
import path from "node:path";
import { BadRequestError, NotFoundError } from "routing-controllers";

type OptionsType = {
  directoryPath: string;
  // fileType?: "image" | undefined;
  isCreateSubDirectory?: boolean;
  maxFileSize?: number;
};

export const fileUploadOptions = (options: OptionsType): Options => {
  const { directoryPath, isCreateSubDirectory = false, maxFileSize } = options;

  return {
    storage: multer.diskStorage({
      destination: (_req, file, cb) => {
        console.log(file, "file in multer option");
        let directory = path.join(
          __dirname,
          "../../../public/uploads",
          directoryPath,
          isCreateSubDirectory ? file.fieldname : "",
        );
        if (!existsSync(directory)) {
          mkdirSync(directory, { recursive: true });
        }
        cb(null, directory);
      },

      filename: (_req, file, cb) => {
        let extension = file.mimetype.split("/")[1];
        let fileName = Date.now() + "." + extension;
        cb(null, fileName);
      },
    }),
    limits: {
      fileSize: maxFileSize ? 1024 * 1024 * maxFileSize : undefined, // max 1mb default allow to upload
    },

    fileFilter: (req, file, cb) => {
      const fileType = file.mimetype.split("/")[0];
      const extension = file.mimetype.split("/")[1];
      let allowedExtensions: string[] = [];
      if (fileType === "image") {
        allowedExtensions = ["jpg", "jpeg", "png"];
      }
      if (fileType === "video") {
        allowedExtensions = ["mp4"];
      }

      if (!allowedExtensions.includes(extension)) {
        cb(new MulterError("LIMIT_FIELD_KEY", file.fieldname));
      }

      cb(null, true);
    },
  };
};
