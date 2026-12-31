import { unlink } from "fs/promises";
import { MulterError } from "multer";

export default async (files: Express.Multer.File[]) => {
  const MAX_VIDEO_SIZE = 10; // 10mb
  const MAX_IMAGE_SIZE = 1; // 1mb

  const oversizedFile = files.find(
    (file) =>
      file.size >
      (file.fieldname === "videos" ? MAX_VIDEO_SIZE : MAX_IMAGE_SIZE) *
        1024 *
        1024,
  );

  if (oversizedFile) {
    await Promise.all(files.map((file) => unlink(file.path).catch(() => {})));
    throw new MulterError("LIMIT_FILE_SIZE", oversizedFile.fieldname);
  } else {
    return true;
  }
};
